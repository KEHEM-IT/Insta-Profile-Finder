from PIL import Image, ImageDraw

def create_icon(size):
    img = Image.new('RGB', (size, size), color='#E1306C')
    draw = ImageDraw.Draw(img)
    
    circle_radius = size // 3
    circle_center = (size // 2, size // 2)
    circle_bbox = [
        circle_center[0] - circle_radius,
        circle_center[1] - circle_radius,
        circle_center[0] + circle_radius,
        circle_center[1] + circle_radius
    ]
    draw.ellipse(circle_bbox, outline='white', width=size//10)
    
    dot_radius = size // 16
    dot_center = (int(size * 0.75), int(size * 0.25))
    dot_bbox = [
        dot_center[0] - dot_radius,
        dot_center[1] - dot_radius,
        dot_center[0] + dot_radius,
        dot_center[1] + dot_radius
    ]
    draw.ellipse(dot_bbox, fill='white')
    
    img.save(f'icon{size}.png')

create_icon(16)
create_icon(48)
create_icon(128)

print('Icons created successfully!')
