import{C as e,it as t,m as n}from"./three-core-C7dkvizb.js";var r=[`transparent`,`#ef4e24`,`#ffc534`,`#17bda8`,`#4b76f9`,`#ea4797`,`#fff6df`,`#151928`],i=new WeakMap;function a(a,o,s){let c=i.get(a);if(!c){c=new e(new Uint8Array(6144),96,16),c.magFilter=c.minFilter=t,i.set(a,c),a.addEventListener(`dispose`,()=>{c?.dispose(),i.delete(a)});let n=a.onBeforeCompile,r=a.customProgramCacheKey();a.customProgramCacheKey=()=>r+`-airbrush`,a.onBeforeCompile=function(e,t){n.call(this,e,t),e.uniforms.uInk={value:c},e.uniforms.uLength={value:o},e.fragmentShader=`uniform sampler2D uInk;uniform float uLength;
`+e.fragmentShader.replace(`if(gloss>.0||damage>.02)`,`
 if((pk==0.||pk==1.||pk==14.)&&abs(vBody.z)>.38){
   vec2 st=vec2(.5+vBody.x/uLength,(vBody.y-.28)/.65);
   vec4 dye=texture2D(uInk,st);
   c=mix(c,dye.rgb,dye.a*smoothstep(0.,.035,min(st.y,1.-st.y)));
 }
 if(gloss>.0||damage>.02)`)},a.needsUpdate=!0}let l=c.image.data,u=r.map((e,t)=>new n(t?e:0));for(let e=0;e<1536;e++){let t=+s[e]||0,n=u[t];l[e*4]=n.r*255,l[e*4+1]=n.g*255,l[e*4+2]=n.b*255,l[e*4+3]=t?255:0}c.needsUpdate=!0}export{a as paint,r as t};