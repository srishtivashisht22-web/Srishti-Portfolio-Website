from PIL import Image

def make_transparent(input_path, output_path):
    img = Image.open(input_path)
    img = img.convert("RGBA")
    
    datas = img.getdata()
    
    newData = []
    for item in datas:
        # Check if the pixel is white or very light (gray background)
        if item[0] > 180 and item[1] > 180 and item[2] > 180:
            newData.append((255, 255, 255, 0))
        else:
            newData.append(item)
            
    img.putdata(newData)
    img.save(output_path, "PNG")

if __name__ == "__main__":
    make_transparent(
        r"c:\Users\srish\OneDrive\Desktop\Portfolio Website\assets\images\profile_final_raw.jpg",
        r"c:\Users\srish\OneDrive\Desktop\Portfolio Website\assets\images\profile_final.png"
    )
