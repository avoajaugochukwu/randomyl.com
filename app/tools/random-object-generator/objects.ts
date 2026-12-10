export const objectCategories: Record<string, string[]> = {
  Kitchen: [
    'spatula', 'whisk', 'colander', 'rolling pin', 'toaster', 'kettle', 'frying pan', 'ladle', 'cutting board', 'can opener',
    'blender', 'measuring cup', 'oven mitt', 'salt shaker', 'teapot', 'cheese grater', 'wooden spoon', 'mixing bowl', 'pizza cutter', 'corkscrew',
    'ice cube tray', 'microwave', 'dish rack', 'apron', 'coffee mug', 'tongs',
  ],
  Office: [
    'stapler', 'paper clip', 'highlighter', 'desk lamp', 'sticky notes', 'scissors', 'tape dispenser', 'calculator', 'binder', 'whiteboard',
    'hole punch', 'rubber stamp', 'pencil sharpener', 'filing cabinet', 'swivel chair', 'mouse pad', 'laptop', 'headset', 'envelope', 'clipboard',
    'push pin', 'rubber band', 'desk calendar', 'ruler', 'eraser', 'business card',
  ],
  Outdoors: [
    'tent', 'backpack', 'compass', 'sleeping bag', 'flashlight', 'canteen', 'hiking boot', 'fishing rod', 'campfire', 'hammock',
    'binoculars', 'lantern', 'pocketknife', 'cooler', 'picnic blanket', 'walking stick', 'kayak paddle', 'bird feeder', 'garden hose', 'wheelbarrow',
    'shovel', 'watering can', 'lawn chair', 'barbecue grill', 'trail map', 'bug spray',
  ],
  Toys: [
    'teddy bear', 'jigsaw puzzle', 'yo-yo', 'rubber duck', 'building blocks', 'jump rope', 'kite', 'marbles', 'toy train', 'doll house',
    'frisbee', 'spinning top', 'water gun', 'bouncy ball', 'dominoes', 'deck of cards', 'rocking horse', 'puppet', 'slinky', 'kaleidoscope',
    'chess set', 'beach ball', 'bubble wand', 'toy robot', 'play dough', 'dice',
  ],
  Bathroom: [
    'toothbrush', 'bar of soap', 'towel', 'shower curtain', 'hair dryer', 'razor', 'bath mat', 'loofah', 'shampoo bottle', 'comb',
    'plunger', 'toilet brush', 'mirror', 'scale', 'cotton swabs', 'hairbrush', 'bathtub', 'toothpaste tube', 'nail clippers', 'tweezers',
    'sponge', 'laundry basket', 'soap dispenser', 'bath bomb', 'washcloth', 'shower cap',
  ],
  Bedroom: [
    'pillow', 'alarm clock', 'blanket', 'nightstand', 'bunk bed', 'slippers', 'wardrobe', 'coat hanger', 'bedside lamp', 'curtains',
    'dresser', 'jewelry box', 'pajamas', 'night light', 'bookshelf', 'duvet', 'sleep mask', 'wall poster', 'laundry hamper', 'rug',
    'diary', 'closet', 'suitcase', 'sock', 'hot water bottle', 'bed sheet',
  ],
  Tools: [
    'hammer', 'screwdriver', 'wrench', 'tape measure', 'saw', 'drill', 'pliers', 'level', 'paintbrush', 'ladder',
    'toolbox', 'crowbar', 'sandpaper', 'duct tape', 'extension cord', 'nail', 'screw', 'padlock', 'chisel', 'vise',
    'paint roller', 'work gloves', 'safety goggles', 'axe', 'glue gun', 'stud finder',
  ],
  Everyday: [
    'umbrella', 'wallet', 'keys', 'sunglasses', 'wristwatch', 'water bottle', 'phone charger', 'bicycle helmet', 'remote control', 'headphones',
    'book', 'candle', 'picture frame', 'clock', 'vase', 'balloon', 'coin', 'trash can', 'doorknob', 'light bulb',
    'battery', 'mailbox', 'skateboard', 'guitar', 'newspaper', 'lunch box',
  ],
};

export const categoryNames = Object.keys(objectCategories);

export function objectPool(category: string): string[] {
  return [...new Set(category === 'All' ? Object.values(objectCategories).flat() : objectCategories[category] ?? [])];
}
