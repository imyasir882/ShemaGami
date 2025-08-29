export const PROMPT_TEMPLATES = {
  photorealistic: "A photorealistic [shot type] of [subject], [action or expression], set in [environment]. The scene is illuminated by [lighting description], creating a [mood] atmosphere. Captured with a [camera/lens details], emphasizing [key textures and details]. The image should be in a [aspect ratio] format.",
  
  sticker: "A [style] sticker of a [subject], featuring [key characteristics] and a [color palette]. The design should have [line style] and [shading style]. The background must be transparent.",
  
  logo: "Create a [image type] for [brand/concept] with the text '[text to render]' in a [font style]. The design should be [style description], with a [color scheme].",
  
  product: "A high-resolution, studio-lit product photograph of a [product description] on a [background surface/description]. The lighting is a [lighting setup] to [lighting purpose]. The camera angle is a [angle type] to showcase [specific feature]. Ultra-realistic, with sharp focus on [key detail]. [Aspect ratio].",
  
  minimalist: "A minimalist composition featuring a single [subject] positioned in the [position] of the frame. The background is a vast, empty [color] canvas, creating significant negative space. Soft, subtle lighting. [Aspect ratio].",
  
  comic: "A single comic book panel in a [art style] style. In the foreground, [character description and action]. In the background, [setting details]. The panel has a [dialogue/caption box] with the text '[Text]'. The lighting creates a [mood] mood. [Aspect ratio].",
};

export const STYLE_PRESETS = {
  vangogh: "Transform into the artistic style of Van Gogh with swirling brushstrokes, thick impasto texture, and vibrant, expressive colors",
  watercolor: "Apply a delicate watercolor painting style with soft, flowing colors, paper texture, and gentle color bleeding effects",
  anime: "Convert to Japanese anime art style with bold outlines, cell shading, vibrant colors, and stylized proportions",
  impressionist: "Apply impressionist painting style like Monet with loose brushwork, light effects, and emphasis on changing light conditions",
  cyberpunk: "Transform into cyberpunk digital art with neon colors, futuristic elements, dark atmosphere, and high-tech aesthetic",
  oilpainting: "Convert to classical oil painting style with rich textures, deep colors, and traditional artistic techniques",
  sketch: "Transform into a detailed pencil sketch with careful shading, cross-hatching, and artistic line work",
  pixelart: "Convert to retro pixel art style with limited color palette and blocky, nostalgic video game aesthetics"
};

export const EDIT_TEMPLATES = {
  add: "Add [element] to the [location] of the image, making sure it fits naturally with the existing lighting and perspective",
  remove: "Remove [element] from the image while maintaining the natural look and filling in the space appropriately",
  change: "Change the [element] in the image to [new element], preserving the overall composition and style",
  lighting: "Adjust the lighting to [lighting description], changing the time of day and mood while keeping all elements intact",
  weather: "Change the weather conditions to [weather type], adding appropriate atmospheric effects",
  season: "Transform the scene to [season], updating vegetation, lighting, and environmental details accordingly"
};

export const COMPOSITION_TEMPLATES = {
  blend: "Seamlessly blend elements from all provided images into a cohesive [scene type], maintaining consistent lighting and perspective",
  collage: "Create an artistic collage using elements from each image, with [transition style] between different sections",
  merge: "Merge the [specific elements] from different images into a single [scene description], ensuring natural integration",
  fantasy: "Combine elements from all images to create a fantasy scene with [magical elements] and [atmosphere description]",
  surreal: "Create a surreal composition using elements from the provided images with [surreal effects] and dreamlike quality"
};
