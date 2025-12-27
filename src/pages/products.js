import asustuf from "../images/asustuf.png";
import applewatch from "../images/applewatch.png";
import iphone14 from "../images/iphone14.png";
import canon from "../images/canon.png";
import iphone14pro from "../images/iphone14pro.png";
import mouse1 from "../images/gamingmouse.png";
import m2air from "../images/m2air.png";
import s23 from "../images/samsungs23.png";
import samsungwatch from "../images/samsungwatch.png";
import nikon from "../images/nikon.png";
import sonyheadphone from "../images/sonyheadphone.png";
import boseheadphone from "../images/boseheadphone.png";
import mechkeyboard from "../images/mechkeyboard.png";
import logitechkeyboard from "../images/logitechkeybord.png";
import jblheadphones from "../images/JBLheadphone.png";
import gopro11 from "../images/gopro11.png";
import rogg14 from "../images/rogg14.png";

const PRODUCTS = [
  {
    id: "p1",
    name: "iPhone 14",
    price: 44999 ,
    image: iphone14 ,
    category: "phones",
    featured: true,
    description: "Apple iPhone 14 with 6.1-inch display and dual-camera system.",
    features: ["5G", "Face ID", "Dual Camera"],
    
  },
  {
    id: "p2",
    name: "iPhone 14 Pro",
    price: 119900,
    image: iphone14pro ,
    category: "phones",
    featured: false,
    description: "iPhone 14 Pro with A16 Bionic chip and ProMotion display.",
    features: ["5G", "Triple Camera", "Face ID"],
   
  },
  {
    id: "p3",
    name: "MacBook Air M2",
    price: 63990,
    image: m2air,
    category: "computers",
    featured: false,
    description: "Apple MacBook Air with M2 chip, 13-inch Retina display.",
    features: ["M2 Chip", "8GB RAM", "256GB SSD"],
    
  },

  {
    id: "p4",
    name: "Canon DSLR Camera",
    price: 54999,
    image: canon,
    category: "camera",
    featured: true,
    description: "Canon DSLR with 24MP and full HD video recording.",
    features: ["24MP", "Full HD", "Interchangeable Lens"],
    
  },
  {
    id: "p5",
    name: "Nikon Mirrorless Camera",
    price: 69999,
    image: nikon,
    category: "camera",
    featured: false,
    description: "Compact mirrorless camera with high-quality sensor.",
    features: ["20MP", "4K Video", "Wi-Fi"],
  
  },
  {
    id: "p6",
    name: "Apple Watch Series 9",
    price: 31900,
    image: applewatch,
    category: "smartwatch",
    featured: false,
    description: "Latest Apple Watch Series 9 with health tracking features.",
    features: ["Heart Rate", "GPS", "Fitness Tracking"],
   
  },
  {
    id: "p7",
    name: "Samsung Galaxy Watch",
    price: 24999,
    image: samsungwatch,
    category: "smartwatch",
    featured: true,
    description: "Samsung Galaxy Watch with AMOLED display and LTE.",
    features: ["AMOLED", "LTE", "Fitness Tracking"],
    
  },
  {
    id: "p8",
    name: "Sony WH-1000XM5",
    price: 24099,
    image: sonyheadphone ,
    category: "headphones", 
    featured: false,
    description: "Sony noise-cancelling wireless headphones with long battery life.",
    features: ["Noise Cancelling", "Wireless", "30h Battery"],
    
  },
  {
    id: "p9",
    name: "Bose QuietComfort 45",
    price: 19990,
    image:  boseheadphone,
    category: "headphones",
    featured: false,
    description: "Bose premium headphones with comfort and amazing sound.",
    features: ["Noise Cancelling", "Wireless", "Comfort Fit"],
    
  },
  {
    id: "p10",
    name: "Gaming Mouse RGB",
    price: 1999,
    image: mouse1,
    category: "gaming",
    featured: true,
    description: "High precision gaming mouse with RGB lights and programmable buttons.",
    features: ["RGB", "High Precision", "Programmable Buttons"],
    
  },
  {
    id: "p11",
    name: "Mechanical Keyboard",
    price: 5999,
    image: mechkeyboard,
    category: "gaming",
    featured: false,
    description: "Mechanical keyboard with customizable backlighting.",
    features: ["Mechanical Keys", "RGB Backlight", "Anti-Ghosting"],
    
  },
  
  {
    id: "p12",
    name: "ROG zephyrus g14",
    price: 114990,
    image: rogg14,
    category: "computers",
    featured: false,
    description: "Dell XPS 15 laptop with Intel i7, 16GB RAM and 512GB SSD.",
    features: ["Intel i7", "16GB RAM", "512GB SSD"],
   
  },
  {
    id: "p13",
    name: "GoPro Hero 11",
    price: 32999,
    image: gopro11,
    category: "camera",
    featured: false,
    description: "GoPro action camera for adventure enthusiasts with 5K video.",
    features: ["5K Video", "Waterproof", "Stabilization"],
    
  },
 
  {
    id: "p14",
    name: "Logitech G Pro X Keyboard",
    price: 9999,
    image: logitechkeyboard,
    category: "gaming", 
    featured: false,
    description: "Mechanical gaming keyboard with customizable keys.",
    features: ["Mechanical Keys", "RGB", "Macro Support"],
    
  },
  {
    id: "p15",
    name: "JBL Quantum 800",
    price: 18999,
    image: jblheadphones,
    category: "headphones",
    featured: false,
    description: "Wireless gaming headset with surround sound.",
    features: ["Wireless", "7.1 Surround", "RGB"],
 
  },
  {
    id: "p16",
    name: "Samsung Galaxy S23",
    price: 68999,
    image: s23,
    category: "phones",
    featured: true,
    description: "Latest Samsung Galaxy S23 with dynamic AMOLED display.",
    features: ["5G", "Triple Camera", "Fast Charging"],
   
  },
  {
    id: "p17",
    name: "Asus TUF Gaming Laptop",
    price: 69990,
    image: asustuf,
    category: "gaming",
    featured: true,
    description: "Ergonomic gaming mouse with high precision sensor.",
    features: ["Ergonomic", "High Precision", "RGB"],
   
  },

  {
    id: "p17",
    name: "Asus TUF Gaming Laptop",
    price: 69990,
    image: asustuf,
    category: "computers",
    featured: false,
    description: "Ergonomic gaming mouse with high precision sensor.",
    features: ["Ergonomic", "High Precision", "RGB"],
   
  },
];


export default PRODUCTS;
