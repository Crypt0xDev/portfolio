import { STORAGE_KEYS } from '@/config/constants';

export const themeScript = `(function(){try{var t=localStorage.getItem(${JSON.stringify(STORAGE_KEYS.theme)});if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;
