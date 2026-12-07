import { z } from 'zod';
export const packages = [
 {id:'starter', name:'Starter', price:25, photos:40, revisions:1, turnaround:'24–48 hours', delivery:'24–48-hour delivery', best:'Trial / small listings'},
 {id:'professional', name:'Professional', price:60, photos:100, revisions:2, turnaround:'24 hours', delivery:'Priority processing · target 24-hour delivery', best:'Regular workflows'},
 {id:'premium', name:'Premium', price:120, photos:200, revisions:2, turnaround:'Priority', delivery:'Priority production scheduling · agreed delivery schedule', best:'Agencies / high volume'},
] as const;
export const WORK_EMAIL = '8pixcreative@gmail.com';
export const socials = [
 {name:'WhatsApp',url:'https://wa.me/254742602830'},
 {name:'Facebook',url:'https://www.facebook.com/share/1bJbVxWGnj/'},
 {name:'Instagram',url:'https://www.instagram.com/idris_kapelo'},
 {name:'TikTok',url:'https://www.tiktok.com/@8.pixel0'},
 {name:'LinkedIn',url:'https://www.linkedin.com/in/8pix-creative-182605209'},
];
export const additionalServices = [
 {name:'Day-to-dusk editing', price:'From $4.50/photo'},
 {name:'Minor object removal', price:'From $2'},
 {name:'Complex object removal', price:'Custom quotation'},
 {name:'Virtual staging', price:'From $18/room'},
 {name:'Background replacement', price:'From $5'},
 {name:'2D floor plans', price:'From $15'},
 {name:'Video editing', price:'Custom quotation'},
] as const;
export const volumeTiers = [
 {range:'1–99 images', rate:'Standard rate'},
 {range:'100–299 images', rate:'5% discount'},
 {range:'300–599 images', rate:'10% discount'},
 {range:'600–999 images', rate:'15% discount'},
 {range:'1,000+ images', rate:'Custom quotation'},
] as const;
export const requestSchema = z.object({
 package:z.enum(['starter','professional','premium','custom']),
 full_name:z.string().trim().min(2,'Please enter your full name.').max(100),
 company:z.string().trim().max(150),
 email:z.string().trim().email('Please enter a valid email.').max(255),
 phone:z.string().trim().min(7,'Please enter a phone number.').max(30).regex(/^[+\d\s().-]+$/,'Please enter a valid phone number.'),
 photo_count:z.coerce.number().int().min(1).max(10000),
 editing_type:z.enum(['HDR / standard enhancement','Interior editing','Exterior editing','Day-to-dusk','Virtual staging','Mixed / custom workflow']),
 instructions:z.string().trim().max(3000),
 turnaround:z.enum(['24–48 hours','24 hours','Priority','Flexible']),
}).superRefine((values,context)=>{
 const pkg=packages.find(p=>p.id===values.package);
 if(pkg&&values.photo_count>pkg.photos)context.addIssue({code:z.ZodIssueCode.custom,path:['photo_count'],message:`This package includes up to ${pkg.photos} photos. Choose Custom request for a larger set.`});
});
export function validateFiles(files:File[]) {
 if(files.length>201) throw new Error('Please upload up to 200 photos and one reference image, or share a folder link for larger sets.');
 let total=0;
 for(const file of files){total+=file.size;if(file.size>20*1024*1024)throw new Error('Each file must be 20 MB or smaller.');if(!/\.(jpe?g|png|webp|tiff?|dng|cr2|cr3|nef|arw|zip)$/i.test(file.name))throw new Error('Use JPG, PNG, WebP, TIFF, RAW or ZIP files.');}
 if(total>100*1024*1024) throw new Error('Upload up to 100 MB per request, or share a folder link in your instructions.');
}
