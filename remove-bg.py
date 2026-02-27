from PIL import Image

# Open the image
img = Image.open('public/logo.png').convert('RGBA')
datas = img.getdata()

newData = []
for item in datas:
    # Change all white (also shades of whites) pixels to transparent
    if item[0] > 200 and item[1] > 200 and item[2] > 200:
        newData.append((255, 255, 255, 0))
    else:
        newData.append(item)

img.putdata(newData)
img.save('public/logo-transparent.png', 'PNG')
print('Logo with transparent background saved as logo-transparent.png')
