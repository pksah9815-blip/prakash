// Extend Astro's public Sharp service to set sensible Markdown-photo defaults.
// Explicit ResponsiveImage/getImage options remain intact.
import sharpService from 'astro/assets/services/sharp';
const variants=[320,480,768,1024,1440,1920];
export default {
  ...sharpService,
  validateOptions(options,config,logger){
    const metadata=typeof options.src==='object'?options.src:null;
    const photo=metadata&&['jpg','jpeg','png','webp','avif','tiff'].includes(metadata.format);
    if(photo && options.quality===undefined){
      const width=Math.min(metadata.width,1440);
      options={...options,width,height:Math.round(metadata.height*width/metadata.width),quality:74,format:'webp',
        widths:[...new Set(variants.filter(w=>w<width).concat(width))],
        sizes:'(max-width: 820px) calc(100vw - 36px), 740px',
        loading:'lazy',decoding:'async'};
    }
    return sharpService.validateOptions(options,config,logger);
  },
};
