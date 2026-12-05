import{r as a,j as i}from"./motion-DWmm-b9T.js";import{C as L,u as x,a as S,V as b,T as N,S as y,b as z,D as V,M as w}from"./three-BROYjEzG.js";function j(e,o=.28,t=.92){return new y({transparent:!0,depthWrite:!1,side:V,uniforms:{uTime:{value:0},uDark:{value:e?1:0},uLime:{value:o},uOpacity:{value:t}},vertexShader:`
      varying vec3 vNormalDir;
      varying vec3 vViewDir;
      varying vec2 vUv;
      varying vec3 vWorldPos;

      void main() {
        vUv = uv;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
        vec4 mvPos = viewMatrix * worldPos;
        vNormalDir = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uDark;
      uniform float uLime;
      uniform float uOpacity;

      varying vec3 vNormalDir;
      varying vec3 vViewDir;
      varying vec2 vUv;
      varying vec3 vWorldPos;

      void main() {
        vec3 N = normalize(vNormalDir);
        vec3 V = normalize(vViewDir);
        float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);
        float fresnel = pow(1.0 - ndotv, 2.3);

        // Two studio key lights matching the reference image
        vec3 L1 = normalize(vec3(-0.45, 0.85, 0.72));
        vec3 L2 = normalize(vec3(0.75, -0.35, 0.65));
        float diff1 = clamp(dot(N, L1) * 0.5 + 0.5, 0.0, 1.0);
        float diff2 = clamp(dot(N, L2) * 0.5 + 0.5, 0.0, 1.0);

        vec3 H1 = normalize(L1 + V);
        vec3 H2 = normalize(L2 + V);
        float spec1 = pow(max(dot(N, H1), 0.0), 56.0);
        float spec2 = pow(max(dot(N, H2), 0.0), 32.0);

        // Light mode: luminous pure white + cool pearl-silver folds
        vec3 lightShadow = vec3(0.77, 0.80, 0.86);
        vec3 lightMid = vec3(0.93, 0.945, 0.965);
        vec3 lightHigh = vec3(1.0, 1.0, 1.0);

        vec3 lightCol = mix(lightShadow, lightMid, smoothstep(0.15, 0.72, diff1));
        lightCol = mix(lightCol, lightHigh, smoothstep(0.58, 0.98, diff1 * 0.7 + fresnel * 0.5));

        // Dark mode: deep smoked graphite glass with crisp silver edge reflections
        vec3 darkShadow = vec3(0.012, 0.013, 0.016);
        vec3 darkMid = vec3(0.055, 0.06, 0.07);
        vec3 darkHigh = vec3(0.3, 0.34, 0.4);

        vec3 darkCol = mix(darkShadow, darkMid, smoothstep(0.15, 0.75, diff1));
        darkCol = mix(darkCol, darkHigh, fresnel * 0.85);

        vec3 col = mix(lightCol, darkCol, uDark);

        // Subtle electric lime caustic rim on right-facing curves
        vec3 lime = vec3(0.659, 1.0, 0.0);
        float rightSide = smoothstep(-1.5, 4.5, vWorldPos.x);
        float caustic = fresnel * rightSide * (0.45 + 0.55 * diff2);
        col = mix(col, lime, clamp(caustic * uLime, 0.0, 0.65));

        // Crisp glossy studio specular streaks
        col += vec3(1.0) * (spec1 * mix(0.85, 0.45, uDark) + spec2 * 0.25);

        float alpha = clamp(uOpacity * (0.42 + fresnel * 0.52 + spec1 * 0.25), 0.0, 0.95);
        gl_FragColor = vec4(col, alpha);
      }
    `})}const C=({isDark:e,isMobile:o,reducedMotion:t})=>{const r=a.useRef(null),s=a.useMemo(()=>({uTime:{value:0},uDark:{value:e?1:0}}),[]);a.useEffect(()=>{r.current&&(r.current.uniforms.uDark.value=e?1:0)},[e]),x(({clock:n})=>{!t&&r.current&&(r.current.uniforms.uTime.value=n.getElapsedTime())});const l=o?36:64;return i.jsxs("mesh",{position:[0,0,-3.8],children:[i.jsx("planeGeometry",{args:[24,14,l,l]}),i.jsx("shaderMaterial",{ref:r,transparent:!0,depthWrite:!1,uniforms:s,vertexShader:`
          uniform float uTime;
          varying vec3 vNormalDir;
          varying vec3 vViewDir;
          varying vec2 vUv;
          varying vec3 vPos;

          void main() {
            vUv = uv;
            vec3 p = position;
            float t = uTime * 0.35;

            // Sculptural S-folds echoing the reference background ridges
            float diag = p.x * 0.38 - p.y * 0.52;
            float fold1 = sin(diag + t * 0.7) * 1.15;
            float fold2 = cos(p.x * 0.28 + p.y * 0.42 - t * 0.5) * 0.75;
            float ridge = exp(-pow(p.y + 2.4 + sin(p.x * 0.35) * 0.8, 2.0) * 0.55) * 1.3;
            p.z += fold1 + fold2 + ridge;

            float dx = cos(diag + t * 0.7) * 0.38 * 1.15 - sin(p.x * 0.28 + p.y * 0.42 - t * 0.5) * 0.28 * 0.75;
            float dy = -cos(diag + t * 0.7) * 0.52 * 1.15 - sin(p.x * 0.28 + p.y * 0.42 - t * 0.5) * 0.42 * 0.75;

            vec3 n = normalize(vec3(-dx, -dy, 1.0));
            vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
            vPos = p;
            vNormalDir = normalize(normalMatrix * n);
            vViewDir = normalize(-mvPos.xyz);
            gl_Position = projectionMatrix * mvPos;
          }
        `,fragmentShader:`
          uniform float uDark;
          varying vec3 vNormalDir;
          varying vec3 vViewDir;
          varying vec2 vUv;
          varying vec3 vPos;

          void main() {
            vec3 N = normalize(vNormalDir);
            vec3 V = normalize(vViewDir);
            float ndotv = clamp(dot(N, V), 0.0, 1.0);
            float fresnel = pow(1.0 - ndotv, 2.2);

            vec3 L = normalize(vec3(-0.35, 0.82, 0.7));
            float diff = clamp(dot(N, L) * 0.5 + 0.5, 0.0, 1.0);
            vec3 H = normalize(L + V);
            float spec = pow(max(dot(N, H), 0.0), 48.0);

            vec3 lightCol = mix(vec3(0.84, 0.865, 0.905), vec3(0.99, 0.995, 1.0), smoothstep(0.25, 0.88, diff));
            vec3 darkCol = mix(vec3(0.012, 0.014, 0.018), vec3(0.055, 0.06, 0.07), smoothstep(0.25, 0.88, diff));
            vec3 col = mix(lightCol, darkCol, uDark);

            // Soft electric-lime caustic aura behind the right portrait side
            float portraitGlow = exp(-length(vPos.xy - vec2(2.7, -0.3)) * 0.34);
            vec3 lime = vec3(0.659, 1.0, 0.0);
            col = mix(col, lime, portraitGlow * mix(0.26, 0.2, uDark));

            col += vec3(1.0) * spec * mix(0.65, 0.28, uDark);

            float alpha = mix(0.72, 0.65, uDark) + fresnel * 0.18;
            gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.95));
          }
        `})]})},h=({points:e,radius:o,isDark:t,limeStrength:r=.28,opacity:s=.85,speed:l=.2,phase:n=0,tubularSegments:d=64,reducedMotion:c})=>{const v=a.useRef(null),m=a.useMemo(()=>{const p=new S(e.map(f=>new b(...f)),!1,"catmullrom",.58);return new N(p,d,o,22,!1)},[e,o,d]),u=a.useMemo(()=>j(t,r,s),[]);return a.useEffect(()=>{u.uniforms.uDark.value=t?1:0,u.uniforms.uLime.value=r,u.uniforms.uOpacity.value=s},[t,r,s,u]),a.useEffect(()=>()=>{m.dispose(),u.dispose()},[m,u]),x(({clock:p})=>{if(c||!v.current)return;const f=p.getElapsedTime()*l+n;v.current.position.y=Math.sin(f)*.14,v.current.rotation.z=Math.cos(f*.7)*.022}),i.jsx("mesh",{ref:v,geometry:m,material:u})},g=({position:e,scale:o,speed:t,phase:r,isDark:s,reducedMotion:l,limeRim:n=.35})=>{const d=a.useRef(null),c=a.useMemo(()=>new y({transparent:!0,depthWrite:!1,uniforms:{uDark:{value:s?1:0},uLimeRim:{value:n}},vertexShader:`
          varying vec3 vNormalDir;
          varying vec3 vViewDir;

          void main() {
            vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
            vNormalDir = normalize(normalMatrix * normal);
            vViewDir = normalize(-mvPos.xyz);
            gl_Position = projectionMatrix * mvPos;
          }
        `,fragmentShader:`
          uniform float uDark;
          uniform float uLimeRim;
          varying vec3 vNormalDir;
          varying vec3 vViewDir;

          void main() {
            vec3 N = normalize(vNormalDir);
            vec3 V = normalize(vViewDir);
            float ndotv = clamp(dot(N, V), 0.0, 1.0);
            float fresnel = pow(1.0 - ndotv, 2.2);

            // Top-left bright specular reflection + bottom-right secondary reflection
            vec3 L1 = normalize(vec3(-0.55, 0.78, 0.75));
            vec3 H1 = normalize(L1 + V);
            float spec1 = pow(max(dot(N, H1), 0.0), 72.0);
            float specSoft = pow(max(dot(N, H1), 0.0), 14.0);

            vec3 centerCol = mix(vec3(0.96, 0.97, 0.99), vec3(0.11, 0.13, 0.17), uDark);
            vec3 rimCol = mix(vec3(0.75, 0.79, 0.85), vec3(0.55, 0.6, 0.68), uDark);
            vec3 col = mix(centerCol, rimCol, fresnel * 0.85);

            // Lime caustic refraction along the lower-right rim
            float bottomRight = clamp((-N.y * 0.7 + N.x * 0.5) * 0.8 + 0.35, 0.0, 1.0);
            col = mix(col, vec3(0.659, 1.0, 0.0), fresnel * bottomRight * uLimeRim);

            col += vec3(1.0) * (spec1 * 1.15 + specSoft * 0.25);

            float alpha = 0.22 + fresnel * 0.68 + spec1 * 0.8;
            gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.96));
          }
        `}),[]);return a.useEffect(()=>{c.uniforms.uDark.value=s?1:0,c.uniforms.uLimeRim.value=n},[s,n,c]),a.useEffect(()=>()=>c.dispose(),[c]),x(({clock:v})=>{if(l||!d.current)return;const m=v.getElapsedTime()*t+r;d.current.position.y=e[1]+Math.sin(m)*.16,d.current.position.x=e[0]+Math.cos(m*.7)*.06}),i.jsx("mesh",{ref:d,position:e,scale:o,material:c,children:i.jsx("sphereGeometry",{args:[1,32,32]})})},D=({reducedMotion:e})=>{const{camera:o}=z(),t=a.useRef({x:0,y:0});return a.useEffect(()=>{const r=s=>{const l=(s.clientX/window.innerWidth-.5)*2,n=(s.clientY/window.innerHeight-.5)*2;t.current={x:l*.38,y:-n*.22}};return window.addEventListener("pointermove",r,{passive:!0}),()=>window.removeEventListener("pointermove",r)},[]),x(({clock:r})=>{if(e)return;const s=r.getElapsedTime()*.18,l=t.current.x+Math.sin(s)*.18,n=t.current.y+Math.cos(s*.8)*.12;o.position.x=w.lerp(o.position.x,l,.04),o.position.y=w.lerp(o.position.y,n,.04),o.lookAt(0,0,-1.5)}),null},P=({isDark:e,isMobile:o,reducedMotion:t})=>{const r=o?42:68;return i.jsxs(i.Fragment,{children:[i.jsx("color",{attach:"background",args:[e?"#030303":"#F4F5F8"]}),i.jsx(C,{isDark:e,isMobile:o,reducedMotion:t}),i.jsx(h,{points:[[-6.4,4.6,-1.2],[-5.4,2.2,-.5],[-6.1,-.4,-.8],[-5,-3.2,-.4]],radius:.78,isDark:e,limeStrength:.08,opacity:.86,speed:.22,phase:.4,tubularSegments:r,reducedMotion:t}),i.jsx(h,{points:[[.2,4.4,-1.5],[-1.5,1.8,-1.1],[-3.8,-.6,-.9],[-1.6,-2.9,-.5],[3.6,-2.8,-.9],[7.4,-1.2,-1.6]],radius:.95,isDark:e,limeStrength:.34,opacity:.82,speed:.18,phase:1.8,tubularSegments:r,reducedMotion:t}),i.jsx(h,{points:[[-8.5,-3.4,-.3],[-3.5,-2.9,-.1],[1.5,-3.6,-.2],[6.8,-2.7,-.4],[9.5,-3.5,-.8]],radius:.82,isDark:e,limeStrength:.42,opacity:.88,speed:.16,phase:3.1,tubularSegments:r,reducedMotion:t}),!o&&i.jsx(h,{points:[[-1.2,3.8,-2],[2.4,2.6,-1.6],[5.8,3.5,-1.2],[8.4,1.2,-1.5]],radius:.68,isDark:e,limeStrength:.45,opacity:.8,speed:.2,phase:4.4,tubularSegments:r,reducedMotion:t}),i.jsx(g,{position:[-2.2,2.05,1.2],scale:.42,speed:.9,phase:.5,isDark:e,reducedMotion:t,limeRim:.18}),i.jsx(g,{position:[.42,-.22,1.45],scale:.58,speed:.75,phase:1.7,isDark:e,reducedMotion:t,limeRim:.42}),i.jsx(g,{position:[.28,1.15,1.15],scale:.22,speed:1.15,phase:2.9,isDark:e,reducedMotion:t,limeRim:.28}),i.jsx(g,{position:[-1.45,-2.75,1.35],scale:.28,speed:1,phase:3.8,isDark:e,reducedMotion:t,limeRim:.48}),!o&&i.jsx(g,{position:[5.75,-2.55,1.35],scale:.34,speed:.85,phase:5,isDark:e,reducedMotion:t,limeRim:.45}),i.jsx(D,{reducedMotion:t})]})},E=({isDark:e})=>{const[o,t]=a.useState(!1),[r,s]=a.useState(!1),[l,n]=a.useState(!0),[d,c]=a.useState(!0);return a.useEffect(()=>{const v=()=>t(window.innerWidth<768);v(),window.addEventListener("resize",v);const m=window.matchMedia("(prefers-reduced-motion: reduce)");s(m.matches);const u=f=>s(f.matches);m.addEventListener("change",u);const p=()=>c(!document.hidden);document.addEventListener("visibilitychange",p);try{const f=document.createElement("canvas");f.getContext("webgl2")||f.getContext("webgl")||n(!1)}catch{n(!1)}return()=>{window.removeEventListener("resize",v),m.removeEventListener("change",u),document.removeEventListener("visibilitychange",p)}},[]),i.jsxs("div",{className:"fixed inset-0 z-0 overflow-hidden pointer-events-none select-none","aria-hidden":"true",children:[i.jsx("div",{className:`absolute inset-0 transition-colors duration-500 ${e?"bg-[radial-gradient(ellipse_at_72%_48%,rgba(168,255,0,0.09),transparent_48%),linear-gradient(160deg,#030303_0%,#08090c_55%,#010101_100%)]":"bg-[radial-gradient(ellipse_at_72%_48%,rgba(168,255,0,0.14),transparent_48%),linear-gradient(160deg,#ffffff_0%,#f4f5f8_52%,#eceff3_100%)]"}`}),l&&i.jsx(L,{dpr:o?[1,1]:[1,1.35],frameloop:d?"always":"demand",camera:{position:[0,0,7.6],fov:44},gl:{antialias:!o,alpha:!0,powerPreference:"high-performance"},className:"absolute inset-0 w-full h-full",children:i.jsx(P,{isDark:e,isMobile:o,reducedMotion:r})})]})};export{E as LiquidBackground};
