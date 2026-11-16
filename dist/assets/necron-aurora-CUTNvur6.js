import{B as N,V as p,G as m,f as y,P as W,S as _,C as I,A as g,D as G,g as L,h as O,i as $}from"./model-source-D2gk1nPz.js";const P="grimcraft-necron-glow",x={value:0};let v=null;const h=new Set,b=new W(1,1,12,20);b.translate(0,.5,0);b.userData.shared=!0;const k=new _({uniforms:{uTime:x},vertexShader:`
    uniform float uTime;
    varying vec2 vUv;
    varying vec3 vWorld;
    void main(){
      vUv=uv;
      vec3 transformed=position;
      vec3 origin=(modelMatrix*vec4(0.,0.,0.,1.)).xyz;
      float phase=origin.x*.71+origin.z*.43;
      transformed.x+=sin(uv.y*6.5-uTime*1.05+phase)*.11*uv.y;
      transformed.z+=sin(uv.y*4.+uTime*.7+phase)*.08*uv.y;
      vWorld=(modelMatrix*vec4(transformed,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);
    }`,fragmentShader:`
    uniform float uTime;
    varying vec2 vUv;
    varying vec3 vWorld;
    float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}
    float fbm(vec2 p){return noise(p)*.57+noise(p*2.03+7.1)*.28+noise(p*4.07+3.9)*.15;}
    void main(){
      vec2 flow=vec2(vUv.x*4.+vWorld.x*.35,vUv.y*3.-uTime*.48+vWorld.z*.2);
      float turbulence=fbm(flow);
      float curtain=sin(vUv.x*23.+turbulence*7.+vUv.y*2.-uTime*.65)*.5+.5;
      float strands=smoothstep(.25,.92,curtain)*smoothstep(.26,.78,turbulence);
      float edges=smoothstep(0.,.17,vUv.x)*smoothstep(0.,.17,1.-vUv.x);
      float vertical=smoothstep(0.,.10,vUv.y)*pow(max(0.,1.-vUv.y),1.4);
      float alpha=edges*vertical*(strands*.62+turbulence*.12);
      if(alpha<.004)discard;
      vec3 color=mix(vec3(.005,.48,.009),vec3(.19,1.,.025),strands);
      gl_FragColor=vec4(color*1.65,alpha);
      #include <colorspace_fragment>
    }`,transparent:!0,blending:g,depthWrite:!1,side:G,toneMapped:!1});k.userData.shared=!0;function j(){const a=new Uint8Array(16384);for(let s=0;s<64;s++)for(let t=0;t<64;t++){const r=Math.hypot((t+.5)/64*2-1,(s+.5)/64*2-1),n=(s*64+t)*4;a[n]=a[n+1]=a[n+2]=255,a[n+3]=Math.round(Math.pow(Math.max(0,1-r),2.5)*255)}const o=new O(a,64,64);return o.needsUpdate=!0,o}const F=j();function M(e,a){const o=new $({map:F,color:e,transparent:!0,opacity:a,blending:g,depthWrite:!1,toneMapped:!1});return o.userData.shared=!0,o}const V=M(3538865,.65),H=M(14614519,1),R=M(5832453,.9),q=M(15204269,1),z=new I(1,48);z.rotateX(-Math.PI/2);z.userData.shared=!0;const D=`
    float hash(vec2 position){return fract(sin(dot(position,vec2(127.1,311.7)))*43758.5453);}
    float noise(vec2 position){vec2 cell=floor(position),fraction=fract(position);fraction=fraction*fraction*(3.-2.*fraction);
      return mix(mix(hash(cell),hash(cell+vec2(1.,0.)),fraction.x),mix(hash(cell+vec2(0.,1.)),hash(cell+vec2(1.,1.)),fraction.x),fraction.y);}
    float gas(vec2 position){return noise(position)*.58+noise(position*2.03+7.1)*.28+noise(position*4.07+3.9)*.14;}
`,C=new _({uniforms:{uTime:x},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float uTime;varying vec2 vUv;
    ${D}
    void main(){vec2 position=(vUv-.5)*2.;float radius=length(position);
      vec2 drift=vec2(uTime*.14,-uTime*.11);
      vec2 warp=vec2(gas(position*2.+drift),gas(position*2.1-drift+13.));
      float density=gas(position*3.+warp*1.3+drift);
      float edge=1.-smoothstep(.62,1.,radius);
      float core=exp(-dot(position,position)*7.);
      vec3 color=mix(vec3(.055,.85,.002),vec3(.65,1.,.13),smoothstep(.3,.8,density)*core);
      gl_FragColor=vec4(color*1.35,edge*(.48+density*.46));
      #include <colorspace_fragment>
    }`,transparent:!0,blending:g,depthWrite:!1,side:G,toneMapped:!1});C.userData.shared=!0;const S=new W(1,1);S.userData.shared=!0;const E=[0,4.7,9.3].map(e=>{const a=new _({uniforms:{uTime:x,uPhase:{value:e}},vertexShader:`varying vec2 vUv;void main(){vUv=uv;vec4 center=modelViewMatrix*vec4(0.,0.,0.,1.);
          center.xy+=position.xy*vec2(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz));gl_Position=projectionMatrix*center;}`,fragmentShader:`uniform float uTime;uniform float uPhase;varying vec2 vUv;
          ${D}
          void main(){vec2 position=(vUv-.5)*2.;float distanceSquared=dot(position,position);
            float edge=pow(max(0.,1.-distanceSquared),2.);
            vec2 drift=vec2(uTime*.12,-uTime*.09)+uPhase;
            vec2 warp=vec2(gas(position*1.8+drift),gas(position*1.7-drift+11.));
            float density=gas(position*2.8+warp*1.5+drift);
            float alpha=edge*smoothstep(.15,.78,density)*.4;
            vec3 color=mix(vec3(.035,.65,.002),vec3(.36,1.,.035),density);
            gl_FragColor=vec4(color*1.45,alpha);
            #include <colorspace_fragment>
          }`,transparent:!0,blending:g,depthWrite:!1,toneMapped:!1});return a.userData.shared=!0,a}),K=[0,5.7,12.4,19.1].map(e=>{const a=new _({uniforms:{uTime:x,uPhase:{value:e}},vertexShader:E[0].vertexShader,fragmentShader:`uniform float uTime;uniform float uPhase;varying vec2 vUv;
          ${D}
          void main(){
            vec2 position=(vUv-.5)*2.;
            // Isotropic, slowly changing density: no upward flow or thin strands.
            vec2 drift=vec2(sin(uTime*.21+uPhase),cos(uTime*.18+uPhase))*.35;
            vec2 warp=vec2(gas(position*1.5+drift+uPhase),gas(position*1.6-drift+uPhase+11.));
            float density=gas(position*2.6+warp*1.1+drift+uPhase);
            float edge=pow(max(0.,1.-dot(position,position)),1.7);
            float alpha=edge*(.12+smoothstep(.24,.78,density)*.48);
            vec3 color=mix(vec3(.025,.52,.055),vec3(.3,1.,.07),density);
            gl_FragColor=vec4(color*1.25,alpha);
            #include <colorspace_fragment>
          }`,transparent:!0,blending:g,depthWrite:!1,toneMapped:!1});return a.userData.shared=!0,a});function w(e,a,o,s){const t=new L(a);t.name=s,t.scale.set(o,o,1),t.userData.pickable=!1,e.add(t)}function X(e,a,o){for(let s=0;s<3;s++){const t=new y(b,k);t.name="necron_aurora_wisp",t.scale.set(a,o,a),t.rotation.y=s*Math.PI/3,t.renderOrder=6,t.userData.pickable=!1,e.add(t)}}function Y(e,a,o,s){const t=new m;t.name=s,t.position.copy(a),t.userData.pickable=!1,e.add(t),w(t,V,o*1.6,"necron_generator_lamp_halo"),w(t,H,o*.6,"necron_generator_lamp_core");for(const r of t.children)r.position.y=o*.16}function J(e,a,o,s){const t=new m;t.name="necron_generator_center",t.position.copy(a),t.userData.pickable=!1,e.add(t);const r=o*.18,n=new y(z,C);n.name="necron_generator_energy_pool",n.scale.setScalar(r),n.userData.pickable=!1,t.add(n),w(t,R,r*2.2,"necron_generator_center_halo"),w(t,q,r*.85,"necron_generator_center_core");for(let l=0;l<3;l++){const i=new y(S,E[l]);i.name="necron_generator_gas_cloud",i.position.set((l-1)*r*.24,r*(.04+l*.06),0),i.scale.set(r*(1.9-l*.2),Math.min(s*.13,r*.65),1),i.frustumCulled=!1,i.userData.pickable=!1,t.add(i)}}function Q(){if(v)return v;try{const e=localStorage.getItem(P);if(e==="current"||e==="off")return v=e}catch{}return v="new"}function T(e){const a=Q();e.traverse(o=>{o.name==="necron_aurora"&&(o.visible=o.userData.necronGeneratorGlow?a!=="off":a==="new"),(o.name==="necron_aura"||o.userData.necronLegacyShell)&&(o.visible=a==="current")})}function ee(e){v=e;try{localStorage.setItem(P,e)}catch{}for(const a of h)T(a);typeof window<"u"&&typeof window.dispatchEvent=="function"&&window.dispatchEvent(new Event("necron-glow-changed"))}function te(e){x.value=e;for(const a of h)a.parent||h.delete(a)}function ae(e){if(e.getObjectByName("necron_aurora"))return;e.traverse(s=>{s.name.endsWith("_gas")&&(s.userData.necronLegacyShell=!0)});const a=new m;a.name="necron_aurora",a.userData.pickable=!1,e.add(a),[[-.33,1.3,0,1.15,1.05],[.34,1.15,.08,1.15,1.1],[-.18,.68,.06,.95,.8],[.12,1.6,0,.85,.65]].forEach(([s,t,r,n,l],i)=>{const u=new y(S,K[i]);u.name="necron_warrior_gas_cloud",u.position.set(s,t,r),u.scale.set(n,l,1),u.userData.pickable=!1,u.userData.necronEffect=!0,a.add(u)}),h.add(e),T(e)}function oe(e,a){if(e.getObjectByName("necron_aurora")||!["obelisk","listening_post","plasma_generator","thermoplasma_generator","thermo_generator"].includes(a))return;e.updateWorldMatrix(!0,!0);const o=new N;if(e.traverse(i=>{const u=i;u.isMesh&&!i.userData.necronEffect&&!i.name.includes("sel")&&!i.name.includes("hitbox")&&(u.geometry.computeBoundingBox(),u.geometry.boundingBox&&o.union(u.geometry.boundingBox.clone().applyMatrix4(u.matrixWorld)))}),o.isEmpty())return;const s=e.matrixWorld.clone().invert(),t=o.clone().applyMatrix4(s),r=t.getSize(new p),n=t.getCenter(new p),l=new m;if(l.name="necron_aurora",l.userData.pickable=!1,l.userData.necronEffect=!0,e.add(l),a==="obelisk"||a==="listening_post"){const i=new m;i.position.set(n.x,t.min.y+r.y*.16,n.z),l.add(i),X(i,Math.min(r.x,r.z)*.95,r.y*.95)}else{l.userData.necronGeneratorGlow=!0;const i=[];e.traverse(c=>{/^marker_capture_light_[1-4]$/i.test(c.name)&&i.push(c)});const u=i.length===0;u&&e.traverse(c=>{/^mrkr_grnd_light_0[1-4]$/i.test(c.name)&&i.push(c)});const f=i.slice(0,4).map(c=>e.worldToLocal(c.getWorldPosition(new p)));if(f.length<4){f.length=0;for(let c=0;c<4;c++){const d=c*Math.PI/2;f.push(new p(n.x+Math.cos(d)*r.x*.31,t.min.y+r.y*.65,n.z+Math.sin(d)*r.z*.31))}}if(u)for(const c of f){const d=Math.atan2(c.z-n.z,c.x-n.x);c.set(n.x+Math.cos(d)*r.x*.32,t.min.y+r.y*1.015,n.z+Math.sin(d)*r.z*.32)}const U=Math.min(r.x,r.z),B=Math.max(.18,U*.12);f.forEach((c,d)=>Y(l,c,B,`necron_generator_light_${d+1}`));const A=Math.max(...f.map(c=>c.y));J(l,new p(n.x,A-r.y*(u?.02:.055),n.z),U,r.y)}h.add(e),T(e)}export{P as NECRON_GLOW_STORAGE_KEY,oe as attachNecronStructureAurora,ae as attachWarriorAurora,Q as necronGlowMode,ee as setNecronGlowMode,te as updateNecronAurora};
