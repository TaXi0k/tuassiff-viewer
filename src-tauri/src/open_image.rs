use std::{fs, path::{Path, PathBuf}};
use image::{Pixel, Rgba};
use rfd::AsyncFileDialog;
use tuassiff::{Data, Error};

// Bitflags of ImagePayload
const FLAG_IMAGE: u8 = 0b0000_0001;

struct ImagePayload {
    width: u32,
    height: u32,
    file_size: u64,
    file_path: PathBuf,
    pixels: Vec<u8>,
}
impl ImagePayload {
    fn into_ipc(self) -> Result<tauri::ipc::Response, String> {
        let path = self.file_path.to_string_lossy();
        let path_len =
            u32::try_from(path.len()).map_err(|_| "e_path_too_long".to_string())?;
        let mut out = Vec::<u8>::with_capacity(1 + 4 + 4 + 8 + 4 + path.len() + self.pixels.len());

        let mut flags_byte = 0x00u8;
        flags_byte |= FLAG_IMAGE; 

        out.extend_from_slice(&flags_byte.to_le_bytes());
        out.extend_from_slice(&self.width.to_le_bytes());
        out.extend_from_slice(&self.height.to_le_bytes());
        out.extend_from_slice(&self.file_size.to_le_bytes());
        out.extend_from_slice(&path_len.to_le_bytes());
        out.extend_from_slice(&path.as_bytes());
        out.extend_from_slice(&self.pixels);

        Ok(tauri::ipc::Response::new(out))
    }
}


#[tauri::command]
pub async fn open_image() -> Result<tauri::ipc::Response, String> {
    if let Some(file) = AsyncFileDialog::new()
        .set_title("Open tuassiff file")
        .pick_file()
        .await {
            let path = file.path();
            match Data::open(path) {
                Ok(img_data) => {
                    let file_size = fs::metadata(Path::new(path))
                        .map_err(|e| format!("e_metadata: {e}"))?
                        .len();

                        let payload = ImagePayload {
                        width: img_data.width(),
                        height: img_data.height(),
                        file_path: path.to_path_buf(),
                        file_size: file_size,
                        pixels: parse_pixels(img_data.pixels()),
                    };
                
                    payload.into_ipc()
                },
                Err(Error::Read(e)) => Err(format!("e_read: {e}")),
                Err(Error::InvalidMagic) => Err(format!("e_magic")),
                Err(Error::UnexpectedEof) => Err(format!("e_eof")),
                Err(Error::InvalidHeader) => Err(format!("e_header")),
                Err(Error::InvalidPixels) => Err(format!("e_pixels")),
                Err(_) => Err(format!("e_unknown")),
            }
        } else {
            Err(format!("e_nofile"))
        }
    
}

#[tauri::command]
pub fn open_startup_image() -> Result<tauri::ipc::Response, String> {
    let Some(path) = std::env::args().nth(1) else {
        return Ok(tauri::ipc::Response::new(
            vec![0x00u8]
        ))
    };

    let path = Path::new(&path);

    match Data::open(path) {
        Ok(img_data) => {
            let file_size = fs::metadata(Path::new(path))
                .map_err(|e| format!("e_metadata: {e}"))?
                .len();
            
                let payload = ImagePayload {
                width: img_data.width(),
                height: img_data.height(),
                file_path: path.to_path_buf(),
                file_size: file_size,
                pixels: parse_pixels(img_data.pixels()),
            };
        
            payload.into_ipc()
        },
        Err(Error::Read(e)) => Err(format!("e_read: {e}")),
        Err(Error::InvalidMagic) => Err(format!("e_magic")),
        Err(Error::UnexpectedEof) => Err(format!("e_eof")),
        Err(Error::InvalidHeader) => Err(format!("e_header")),
        Err(Error::InvalidPixels) => Err(format!("e_pixels")),
        Err(_) => Err(format!("e_unknown")),
    }

}

fn parse_pixels(pixels: &[Rgba<u8>]) -> Vec<u8> {
    pixels.iter().flat_map(|p| p.channels().iter().copied()).collect()
}
