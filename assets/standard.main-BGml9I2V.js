import{An as e,At as t,Bt as n,C as r,Cn as i,Ct as a,D as o,Dr as s,En as c,Et as l,F as u,Gt as d,H as f,Hn as p,Ii as m,Ir as h,J as g,Ji as _,Jn as v,Kr as y,L as b,Lr as x,Mn as S,Mt as C,Ni as w,Nr as T,Or as E,P as D,Qt as O,S as k,Sr as A,Ti as ee,Tr as j,Tt as te,Vi as M,Vr as N,Vt as P,Wr as ne,Yi as re,Z as F,_ as I,_a as L,ba as R,bn as ie,br as z,bt as ae,ct as oe,d as se,da as ce,ea as B,ei as le,et as ue,f as de,fi as V,fn as et,ft as H,gn as tt,gr as nt,gt as rt,ht as U,i as W,ia as it,jt as G,ki as at,la as ot,m as st,ma as ct,oi as lt,on as ut,pa as dt,pr as en,qi as tn,r as K,ri as nn,rr as rn,sa as an,sn as on,t as q,ta as sn,u as J,ut as cn,v as ln,va as un,vr as dn,wn as er,yi as tr,zt as nr}from"./index-B-IYo1h4.js";import{a as rr,b as ir,c as ar,m as or,o as sr,s as cr,t as lr,u as ur,y as dr}from"./hd_standard.model-yvKptkZL.js";import{n as ei}from"./standard.shared-BQkIUfwZ.js";import{n as ti,t as ni}from"./hd_standard.shared-CRe6B1De.js";var ri=new Float32Array(ae([])),ii=le(),ai=(e,t)=>{let n=e.style.light.properties,r=n.get(`position`),i=[-r.x,-r.y,r.z];n.get(`anchor`)===`viewport`&&ue(i,i,nr(ii,-e.transform.angle));let a=n.get(`color`).toNonPremultipliedRenderColor(null),o=t.paint.get(`model-color`).constantOr(G.white).toNonPremultipliedRenderColor(null).toArray01();return o[3]=t.paint.get(`model-color-mix-intensity`).constantOr(0),{lightPos:i,lightIntensity:n.get(`intensity`),lightColor:[a.r,a.g,a.b],colorMix:o,aoIntensity:t.paint.get(`model-ambient-occlusion-intensity`)}},oi=(e,t,n,r,i,a,s,c,l=[0,0,0],u,d,f,p=1)=>{let m=s.pbrMetallicRoughness,h=f||i.colorMix;if(d){let e=d.color;h=[e.r,e.g,e.b,d.colorMix],c=d.emissionStrength,a*=d.opacity}return{u_matrix:e,u_lighting_matrix:t,u_normal_matrix:n,u_node_matrix:r||ri,u_lightpos:i.lightPos,u_lightintensity:i.lightIntensity,u_lightcolor:i.lightColor,u_camera_pos:l,u_opacity:a,u_alphaMask:+(s.alphaMode===`MASK`),u_alphaCutoff:s.alphaCutoff,u_baseColorFactor:m.baseColorFactor.toNonPremultipliedRenderColor(null).toArray01(),u_emissiveFactor:s.emissiveFactor.toNonPremultipliedRenderColor(null).toArray01(),u_metallicFactor:m.metallicFactor,u_roughnessFactor:m.roughnessFactor,u_baseColorTexture:o.BaseColor,u_metallicRoughnessTexture:o.MetallicRoughness,u_normalTexture:o.Normal,u_occlusionTexture:o.Occlusion,u_emissionTexture:o.Emission,u_lutTexture:o.LUT,u_color_mix:h,u_aoIntensity:i.aoIntensity,u_emissive_strength:c,u_occlusionTextureTransform:u||[0,0,0,0],u_dithered_discard_threshold:p,u_model_mesh_params:[0,1,0,0]}},si=(e,t=ri,n=ri)=>({u_matrix:e,u_instance:t,u_node_matrix:n});function ci(e,n,r,i){let a=1<<e.z;n.lat=t((i/P+e.y)/a),n.lng=F((r/P+e.x)/a)}var Y=new Float64Array(16),X=new Float64Array(16),li=new Float64Array(16),ui=new Float64Array(16),Z=new Float64Array(16),di=new Float64Array(16),ea=new Float64Array(16),Q=[0,0,0],ta=[0,0,0],na=new Float32Array(16),ra=[0,0,0],ia=new Float64Array(16),aa=new Float64Array(16),oa=new Float64Array(16),sa=[0,0,0],ca=[];function la(e){let t=e.cameraWorldSizeForFog/e.worldSize;return a(oa,e.worldToFogMatrix,[t,t,1])}function ua(e,t,n,r){return p(e,t,n),rt(r,lr)||a(e,e,r),e}function da(e,t,n,r){let i=n?t.lightsStyleAabb:e.aabb,a=i?i.min[2]:1/0,o=(i?i.max[2]:-1/0)-a;return[isFinite(a)?a:0,o>0&&isFinite(o)?o:1,+!!r,0]}function eo(e,t){return t.featureBuffer?e.partStyleUBO:null}function to(e,t,n,r,i,a=null){let s=n.material,c=r.context,{baseColorTexture:l,metallicRoughnessTexture:u}=s.pbrMetallicRoughness,{normalTexture:d,occlusionTexture:f,emissionTexture:p}=s;function m(t,n,r){if(t&&(e.push(n),c.activeTexture.set(c.gl.TEXTURE0+r),t.gfxTexture)){let{minFilter:e,magFilter:n,wrapS:r,wrapT:i}=t.sampler;t.gfxTexture.bindExtraParam(e,n,r,i)}}m(l,`HAS_TEXTURE_u_baseColorTexture`,o.BaseColor),m(u,`HAS_TEXTURE_u_metallicRoughnessTexture`,o.MetallicRoughness),m(d,`HAS_TEXTURE_u_normalTexture`,o.Normal),m(f,`HAS_TEXTURE_u_occlusionTexture`,o.Occlusion),m(p,`HAS_TEXTURE_u_emissionTexture`,o.Emission),i&&(i.texture||=new M(r.context,i.image,[i.image.height,i.image.height,i.image.height],c.gl.RGBA8),c.activeTexture.set(c.gl.TEXTURE0+o.LUT),i.texture&&i.texture.bind(c.gl.LINEAR,c.gl.CLAMP_TO_EDGE),e.push(`APPLY_LUT_ON_GPU`)),n.texcoordBuffer&&(e.push(`HAS_ATTRIBUTE_a_uv_2f`),t.push(n.texcoordBuffer)),n.colorBuffer&&(e.push(n.colorBuffer.itemSize===12?`HAS_ATTRIBUTE_a_color_3f`:`HAS_ATTRIBUTE_a_color_4f`),t.push(n.colorBuffer)),n.normalBuffer&&(e.push(`HAS_ATTRIBUTE_a_normal_4n`),t.push(n.normalBuffer)),a&&(e.push(`HAS_ATTRIBUTE_a_feature`),t.push(n.featureBuffer)),s.alphaMode!==`OPAQUE`&&s.alphaMode!==`MASK`||e.push(`UNPREMULT_TEXTURE_IN_SHADER`),s.defined||e.push(`DIFFUSE_SHADED`);let h=r.shadowRenderer;h&&h.enabled&&(e.push(`RENDER_SHADOWS`),h.useNormalOffset&&e.push(`NORMAL_OFFSET`))}function no(e,t,n,r,i,a,o){let s=e.modelOpacity,c=t.context,l=new I(c.gl.LEQUAL,e.isLightMesh?I.ReadOnly:I.ReadWrite,t.depthRangeFor3D),u=t.transform,d=e.mesh,f=d.material,p=t.style.fog;u.projection.zAxisUnit===`pixels`?Y.set(e.nodeModelMatrix):w(Y,i.zScaleMatrix,e.nodeModelMatrix),w(Y,i.negCameraPosMatrix,Y),S(X,Y),g(X,X);let m=n.paint.get(`model-color-use-theme`).constantOr(`default`)===`none`,h=n.paint.get(`model-emissive-strength`).constantOr(0),_={defines:[]},v=[],y=t.shadowRenderer;y&&(y.useNormalOffset=!1),to(_.defines,v,d,t,m?null:n.lut);let b=null;if(p&&(b=w(li,la(u),e.nodeModelMatrix),u.projection.name!==`globe`)){let e=d.aabb.min,t=d.aabb.max,[n,r]=p.getOpacityForBounds(b,e[0],e[1],t[0],t[1]);_.overrideFog=n>=.05||r>=.05}let x=ln(t,n.paint.get(`model-cutoff-fade-range`));x.shouldRenderCutoff&&_.defines.push(`RENDER_CUTOFF`);let C=t.getOrCreateProgram(`model`,_),T=oi(e.worldViewProjection,Y,X,null,r,s,f,h,void 0,void 0,e.materialOverride,e.modelColor);t.uploadCommonUniforms(c,C,null,b,x,e.lightOverrides),t.renderPass!==`shadow`&&y&&y.enabled&&y.setupShadowsFromMatrix(e.nodeModelMatrix,C),C.draw(t,c.gl.TRIANGLES,l,a,o,d.material.doubleSided?K.disabled:K.backCCW,T,n.id,d.vertexBuffer,d.indexBuffer,d.segments,n.paint,u.zoom,void 0,v)}function ro(e,t){return e.style._importedAsBasemap?`basemap`:t.scope}function io(e,t,n,r,i,a,o,s,c,l,u){let d=e.transform,f=!!t.isGeometryBloom&&t.isGeometryBloom;if(t.minZoom!==void 0&&e.transform.zoom<t.minZoom||t.maxZoom!==void 0&&e.transform.zoom>t.maxZoom||f&&e.renderPass===`shadow`)return;let p=d.projection.name===`globe`?cr(n,d):[...n];w(p,p,t.globalMatrix);let m=w([],r,p);if(t.meshes)for(let e of t.meshes){let r=s.get(e.material.name);if(r&&r.opacity<=0)continue;if(e.material.alphaMode!==`BLEND`){o.push({mesh:e,depth:0,modelIndex:i,worldViewProjection:m,nodeModelMatrix:p,isLightMesh:f,materialOverride:r,modelOpacity:c,modelColor:l,lightOverrides:u,node:t,modelMatrix:n});continue}let h=H([],e.centroid,m);!d.isOrthographic&&h[2]<=0||a.push({mesh:e,depth:h[2],modelIndex:i,worldViewProjection:m,nodeModelMatrix:p,isLightMesh:f,materialOverride:r,modelOpacity:c,modelColor:l,lightOverrides:u,node:t,modelMatrix:n})}if(t.children)for(let d of t.children)io(e,d,n,r,i,a,o,s,c,l,u)}function ao(e,t,n,r,i){let a=n.shadowRenderer;if(!a)return;let o=a.getShadowPassDepthMode(),s=si(i||a.calculateShadowPassMatrixFromMatrix(t));n.getOrCreateProgram(`modelDepth`).draw(n,n.context.gl.TRIANGLES,o,J.disabled,q.disabled,K.disabled,s,r.id,e.vertexBuffer,e.indexBuffer,e.segments,r.paint,n.transform.zoom,void 0,void 0)}function oo(e,t,n,r){let i=function(e,t){if(t.footprintDebugMesh)return t.footprintDebugMesh;if(!t.footprint)return null;let n=e.context,r=t.footprint.vertices,i=t.footprint.indices,a=new ct;a.reserve(r.length/2);for(let e=0;e<r.length;e+=2)a.emplaceBack(r[e],r[e+1]);let o=new O;o.reserve(i.length);for(let e=0;e<i.length;e+=3)o.emplaceBack(i[e],i[e+1],i[e+2]);let s=n.createVertexBuffer(a,nt.members),c=n.createIndexBuffer(o),l=T.simpleSegment(0,0,r.length,i.length),u=t.id||t.name||`footprint`,d,f=parseInt(u,10);d=isNaN(f)?function(e){let t=0;for(let n=0;n<e.length;n++)t=(t<<5)-t+e.charCodeAt(n)|0;return t}(u):f;let p=nn(d),m=nn(d+1),h=nn(d+2);return t.footprintDebugMesh={vertexBuffer:s,indexBuffer:c,segments:l,color:new G(p,m,h,.5)},t.footprintDebugMesh}(e,n);if(!i)return;let a=e.context,o=a.gl,s=e.getOrCreateProgram(`debug`),c=i.color,l=I.disabled;a.activeTexture.set(o.TEXTURE0),e.emptyTexture.bind(o.LINEAR,o.CLAMP_TO_EDGE),s.draw(e,o.TRIANGLES,l,J.disabled,q.alphaBlended,K.disabled,u(r,c.toPremultipliedRenderColor(null)),`$debug`,i.vertexBuffer,i.indexBuffer,i.segments)}function so(e,t,n,r,i,a){for(let o of i){let i={...r};i.part=o;let s={type:`Unknown`,id:t,properties:i},c={orientation:e.paint.get(`model-rotation`).evaluate(s,n)};a.set(o,c)}}function co(e,t,n,r,i,a){for(let o of i){let i={...r};i.part=o;let s={type:`Unknown`,id:t,properties:i},c={color:e.paint.get(`model-color`).evaluate(s,n),colorMix:e.paint.get(`model-color-mix-intensity`).evaluate(s,n),opacity:e.paint.get(`model-opacity`).evaluate(s,n),emissionStrength:e.paint.get(`model-emissive-strength`).evaluate(s,n)};a.set(o,c)}}function lo(e,t,n,r,i){let a=!1,o=ai(e,t);for(let n of r)n.modelOpacity!==1&&(no(n,e,t,o,i[n.modelIndex],J.disabled,q.disabled),a=!0);for(let n of r){let r=n.modelOpacity===1?J.disabled:e.stencilModeFor3D();no(n,e,t,o,i[n.modelIndex],r,e.colorModeForRenderPass())}a&&e.resetStencilClippingMasks();let s=q.additive;for(let r of n)no(r,e,t,o,i[r.modelIndex],J.disabled,r.isLightMesh?s:e.colorModeForRenderPass());if(e.options.showModelBounds&&e.renderPass===`translucent`&&W.drawModelBounds){for(let t of r)W.drawModelBounds(e,t.mesh.aabb,t.worldViewProjection);for(let t of n)W.drawModelBounds(e,t.mesh.aabb,t.worldViewProjection)}}function uo(e,t,n){let r=t.updateZoomBasedPaintProperties(),i=function(e,t,n){let r=e.terrain,i=r?r.exaggeration():0,a=i>0?r.findDEMTileFor(n):null,o=a&&a.dem;if(o||(i=0),i===0&&(t.terrainElevationMin=0,t.terrainElevationMax=0),i===t.validForExaggeration&&(i===0||a.tileID===t.validForDEMTile.id&&o._timestamp===t.validForDEMTile.timestamp))return!1;let s=o?lt.create(r,n,a):null,c,l;for(let e in t.instancesPerModel){let n=t.instancesPerModel[e];for(let e=0;e<n.instancedDataArray.length;++e){let r=(s?i*s.getElevationAt(0|n.instancedDataArray.float32[16*e],0|n.instancedDataArray.float32[16*e+1],!0,!0):0)+n.instancesEvaluatedElevation[e];n.instancedDataArray.float32[16*e+6]=r,c=c?Math.min(t.terrainElevationMin,r):r,l=l?Math.max(t.terrainElevationMax,r):r}}return t.terrainElevationMin=c||0,t.terrainElevationMax=l||0,t.validForExaggeration=i,t.validForDEMTile=o?{id:a.tileID,timestamp:o._timestamp}:{id:void 0,timestamp:0},!0}(e,t,n);(r||i)&&(t.uploaded=!1,t.upload(e.context))}var $={shadowUniformsInitialized:!1,useSingleShadowCascade:!1,tileMatrix:new Float64Array(16),shadowTileMatrix:new Float32Array(16),aabb:new c([0,0,0],[P,P,0])};function es(e,t,n){let r=1<<e.canonical.z,i=t.elevation,a=e.canonical.x/r,o=(e.canonical.x+1)/r,c=e.canonical.y/r,l=(e.canonical.y+1)/r,u=t._centerAltitude;if(i){let t=i.getMinMaxForTile(e);t&&t.max>u&&(u=t.max)}let d=v(n.x,a,o)-n.x,f=v(n.y,c,l)-n.y,p=s(u,t.center.lat)-n.z;return t._zoomFromMercatorZ(Math.sqrt(d*d+f*f+p*p))}function ts(e,t,n,r,i,a,o,s){let c=e.context,l=e.renderPass===`shadow`,u=e.shadowRenderer,d=l&&u?u.getShadowPassDepthMode():new I(c.gl.LEQUAL,I.ReadWrite,e.depthRangeFor3D),f=e.isTileAffectedByFog(o),p=e.transform.projection.name===`globe`;if(r.meshes)for(let m of r.meshes){let h=p?[]:[`MODEL_POSITION_ON_GPU`],g=[],_,v,y,b=!p&&i.instancedDataArray.length>20;b&&h.push(`INSTANCED_ARRAYS`);let x=ln(e,t.paint.get(`model-cutoff-fade-range`));if(x.shouldRenderCutoff&&h.push(`RENDER_CUTOFF`),l&&u)_=e.getOrCreateProgram(`modelDepth`,{defines:h}),v=si(s.shadowTileMatrix,s.shadowTileMatrix,r.globalMatrix),y=q.disabled;else{to(h,g,m,e,t.paint.get(`model-color-use-theme`).constantOr(`default`)===`none`?null:t.lut),_=e.getOrCreateProgram(`model`,{defines:h,overrideFog:f});let i=m.material,l=t.paint.get(`model-opacity`).constantOr(1),d=t.paint.get(`model-emissive-strength`).constantOr(0);v=oi(o.expandedProjMatrix,r.globalMatrix,na,null,n,l,i,d,a),u&&u.enabled&&(s.shadowUniformsInitialized?_.setShadowUniformValues(c,u.getShadowUniformValues()):(u.setupShadows(o.toUnwrapped(),_,`model-tile`),s.shadowUniformsInitialized=!0)),y=x.shouldRenderCutoff||l<1||i.alphaMode!==`OPAQUE`?q.alphaBlended:q.unblended}e.uploadCommonUniforms(c,_,o.toUnwrapped(),null,x);let S=m.material.doubleSided?K.disabled:K.backCCW;if(b)g.push(i.instancedDataBuffer),_.draw(e,c.gl.TRIANGLES,d,J.disabled,y,S,v,t.id,m.vertexBuffer,m.indexBuffer,m.segments,t.paint,e.transform.zoom,void 0,g,i.instancedDataArray.length);else{let n=l?`u_instance`:`u_normal_matrix`;for(let r=0;r<i.instancedDataArray.length;++r)v[n]=new Float32Array(i.instancedDataArray.arrayBuffer,64*r,16),_.draw(e,c.gl.TRIANGLES,d,J.disabled,y,S,v,t.id,m.vertexBuffer,m.indexBuffer,m.segments,t.paint,e.transform.zoom,void 0,g)}}if(r.children)for(let c of r.children)ts(e,t,n,c,i,a,o,s)}function ns(e,t,n,r,i){let a=e.node;if(a.lodMeshes&&a.lodMeshes.length>0){if(e.targetLod<0)e.targetLod=+(t>r);else{let a=i>0?n/1e3/i:1;e.targetLod=v(t>r?e.targetLod+a:e.targetLod-a,0,1)}}else e.targetLod=0}function rs(e,t,n,r){if(!n.modelManager)return!0;let i=n.modelManager;if(!n.shadowRenderer)return!0;let a=n.shadowRenderer,o=t.aabb,s=!0,c=e.maxHeight;if(c===0){let t=0;for(let n in e.instancesPerModel){let e=i.getModel(n,r);e?t=Math.max(t,Math.max(Math.max(e.aabb.max[0],e.aabb.max[1]),e.aabb.max[2])):s=!1}c=e.maxScale*t*1.41+e.maxVerticalOffset,s&&(e.maxHeight=c)}o.max[2]=c,o.min[2]+=e.terrainElevationMin,o.max[2]+=e.terrainElevationMax,H(o.min,o.min,t.tileMatrix),H(o.max,o.max,t.tileMatrix);let l=o.intersects(a.getCurrentCascadeFrustum());return n.currentShadowCascade===0&&(e.isInsideFirstShadowMapFrustum=l===2),l===0}function is(e,t){let n=e.uniformValues.u_cutoff_params[0],r=e.uniformValues.u_cutoff_params[1],i=e.uniformValues.u_cutoff_params[2],a=e.uniformValues.u_cutoff_params[3];return r===n||a===i?1:v(((t-n)/(r-n)-i)/(a-i),0,1)}function as(e,t,n,r){if(t.pitch<20)return 1;let i=w(ia,t.getWorldToCameraMatrix(),e),a=n.min[2],o=1/0,s=0,c=-1/0,l=0;for(let e=0;e<4;e++){let t=e<2?n.min[0]:n.max[0],r=e===1||e===2?n.max[1]:n.min[1],u=i[1]*t+i[5]*r+i[9]*a+i[13],d=i[2]*t+i[6]*r+i[10]*a+i[14];u<o&&(o=u,s=d),u>c&&(c=u,l=d)}let u=v(r[0],0,1),d=100*t.pixelsPerMeter*v(r[1],0,1),f=v(r[2],0,1),p=an(o,c,u),m=-an(s,l,u)*Math.tan(.5*t.fovX);if(d===0)return p<-Math.abs(m)?f:1;let h=(-Math.abs(m)-p)/d,g=v(an(1,f,h),f,1);return an(1,g,v((t.pitch-20)/20,0,1))}var os={model:D(`#include "_prelude_fog.fragment.glsl"
#include "_prelude_shadow.fragment.glsl"
#include "_prelude_lighting.glsl"
#include "_prelude_indicator_cutout.fragment.glsl"
#include "_prelude_feature_cutout.fragment.glsl"
uniform float u_opacity;
#ifdef DITHERED_DISCARD
uniform float u_dithered_discard_threshold;
#endif
#ifndef LIGHTING_3D_MODE
uniform vec3 u_lightcolor;uniform vec3 u_lightpos;uniform float u_lightintensity;
#endif
uniform vec4 u_baseColorFactor;uniform vec4 u_emissiveFactor;uniform float u_metallicFactor;uniform float u_roughnessFactor;uniform float u_emissive_strength;in highp vec4 v_position_height;in lowp vec4 v_color_mix;
#ifdef RENDER_SHADOWS
in highp vec4 v_pos_light_view_0;in highp vec4 v_pos_light_view_1;in float v_depth_shadows;
#endif
#ifdef OCCLUSION_TEXTURE_TRANSFORM
uniform vec4 u_occlusionTextureTransform;
#endif
#pragma mapbox: define-attribute highp vec4 normal_4n
#pragma mapbox: define-attribute highp vec3 color_3f
#pragma mapbox: define-attribute highp vec4 color_4f
#pragma mapbox: define-attribute highp vec2 uv_2f
#pragma mapbox: initialize-attribute highp vec4 normal_4n
#pragma mapbox: initialize-attribute highp vec3 color_3f
#pragma mapbox: initialize-attribute highp vec4 color_4f
#pragma mapbox: initialize-attribute highp vec2 uv_2f
#ifdef HAS_ATTRIBUTE_a_feature
in lowp vec4 v_roughness_metallic_emissive_alpha;in mediump vec4 v_height_based_emission_params;
#endif
#ifdef HAS_TEXTURE_u_baseColorTexture
uniform sampler2D u_baseColorTexture;uniform bool u_baseTextureIsAlpha;uniform bool u_alphaMask;uniform float u_alphaCutoff;
#endif
#ifdef HAS_TEXTURE_u_metallicRoughnessTexture
uniform sampler2D u_metallicRoughnessTexture;
#endif
#ifdef HAS_TEXTURE_u_occlusionTexture
uniform sampler2D u_occlusionTexture;uniform float u_aoIntensity;
#endif
#ifdef HAS_TEXTURE_u_normalTexture
uniform sampler2D u_normalTexture;
#endif
#ifdef HAS_TEXTURE_u_emissionTexture
uniform sampler2D u_emissionTexture;
#endif
#ifdef APPLY_LUT_ON_GPU
uniform highp sampler3D u_lutTexture;
#endif
#define saturate(_x) clamp(_x,0.,1.)
vec3 linearTosRGB(vec3 color) {return pow(color,vec3(1./2.2));}vec3 sRGBToLinear(vec3 srgbIn) {return pow(srgbIn,vec3(2.2));}float calculate_NdotL(vec3 normal,vec3 lightDir) {const float ext=0.70710678118;return (clamp(dot(normal,lightDir),-ext,1.0)+ext)/(1.0+ext);}vec3 getDiffuseShadedColor(vec3 albedo,vec3 normal,vec3 lightDir,vec3 lightColor)
{
#ifdef LIGHTING_3D_MODE
vec3 transformed_normal=vec3(-normal.xy,normal.z);float lighting_factor;
#ifdef RENDER_SHADOWS
lighting_factor=shadowed_light_factor_normal(transformed_normal,v_pos_light_view_0,v_pos_light_view_1,v_depth_shadows);
#else
lighting_factor=saturate(dot(transformed_normal,u_lighting_directional_dir));
#endif
return apply_lighting(albedo,transformed_normal,lighting_factor);
#else
vec3 n=normal;float colorvalue=((albedo.x*0.2126)+(albedo.y*0.7152))+(albedo.z*0.0722);vec3 c=vec3(0.03,0.03,0.03);float directional=clamp(dot(n,vec3(lightDir)),0.0,1.0);directional=mix(1.0-u_lightintensity,max((1.0-colorvalue)+u_lightintensity,1.0),directional);vec3 c3=c+clamp((albedo*directional)*lightColor,mix(vec3(0.0),vec3(0.3),vec3(1.0)-lightColor),vec3(1.0));return c3;
#endif
}vec4 getBaseColor() {vec4 albedo=u_baseColorFactor;
#ifdef HAS_ATTRIBUTE_a_color_3f
albedo*=vec4(color_3f,1.0);
#endif
#ifdef HAS_ATTRIBUTE_a_feature
#else
#ifdef HAS_ATTRIBUTE_a_color_4f
albedo*=color_4f;
#endif
#endif
#if defined (HAS_TEXTURE_u_baseColorTexture) && defined (HAS_ATTRIBUTE_a_uv_2f)
vec4 texColor=texture(u_baseColorTexture,uv_2f);if(u_alphaMask) {if (texColor.w < u_alphaCutoff) {discard;}}
#ifdef UNPREMULT_TEXTURE_IN_SHADER
texColor=vec4(unpremultiplyColor(texColor),1.0);
#endif
if(u_baseTextureIsAlpha) {if (texColor.r < 0.5) {discard;}} else {texColor.rgb=sRGBToLinear(texColor.rgb);albedo*=texColor;}
#endif
vec4 color=vec4(mix(albedo.rgb,v_color_mix.rgb,v_color_mix.a),albedo.a);
#ifdef APPLY_LUT_ON_GPU
color=applyLUT(u_lutTexture,color);
#endif
return color;}highp mat3 cotangentFrame(highp vec3 N,highp vec3 p,highp vec2 uv ) {
#ifdef HAS_TEXTURE_u_normalTexture
highp vec3 dp1=vec3(dFdx(p.x),dFdx(p.y),dFdx(p.z));highp vec3 dp2=vec3(dFdy(p.x),dFdy(p.y),dFdy(p.z));highp vec2 duv1=vec2(dFdx(uv.x),dFdx(uv.y));highp vec2 duv2=vec2(dFdy(uv.x),dFdy(uv.y));highp vec3 dp2perp=cross( dp2,N );highp vec3 dp1perp=cross( N,dp1 );highp vec3 T=native_window_space_tangent(dp2perp*duv1.x+dp1perp*duv2.x);highp vec3 B=native_window_space_tangent(dp2perp*duv1.y+dp1perp*duv2.y);highp float lengthT=dot(T,T);highp float lengthB=dot(B,B);highp float maxLength=max(lengthT,lengthB);highp float invmax=inversesqrt( maxLength );highp mat3 res=mat3( T*invmax,B*invmax,N );return res;
#else
return mat3(1.0);
#endif
}highp vec3 getNormal(){highp vec3 n;
#ifdef HAS_ATTRIBUTE_a_normal_4n
n=normalize(normal_4n.xyz);
#else
highp vec3 fdx=vec3(dFdx(v_position_height.x),dFdx(v_position_height.y),dFdx(v_position_height.z));highp vec3 fdy=vec3(dFdy(v_position_height.x),dFdy(v_position_height.y),dFdy(v_position_height.z));n=native_window_space_normal(fdx,fdy);
#endif
#if defined(HAS_TEXTURE_u_normalTexture) && defined(HAS_ATTRIBUTE_a_uv_2f)
vec3 nMap=texture( u_normalTexture,uv_2f).xyz;nMap=normalize(2.0*nMap-vec3(1.0));highp vec3 v=native_tbn_view_dir(v_position_height.xyz);highp mat3 TBN=cotangentFrame(n,v,uv_2f);n=normalize(TBN*nMap);
#endif
return n;}struct Material {float perceptualRoughness;float alphaRoughness;float metallic;vec3 f90;vec4 baseColor;vec3 diffuseColor;vec3 specularColor;highp vec3 normal;};Material getPBRMaterial() {Material mat;mat.baseColor=getBaseColor();mat.perceptualRoughness=u_roughnessFactor;mat.metallic=u_metallicFactor;
#ifdef HAS_ATTRIBUTE_a_feature
mat.perceptualRoughness=v_roughness_metallic_emissive_alpha.x;mat.metallic=v_roughness_metallic_emissive_alpha.y;mat.baseColor.w*=v_roughness_metallic_emissive_alpha.w;
#endif
#if defined(HAS_TEXTURE_u_metallicRoughnessTexture) && defined(HAS_ATTRIBUTE_a_uv_2f)
vec4 mrSample=texture(u_metallicRoughnessTexture,uv_2f);mat.perceptualRoughness*=mrSample.g;mat.metallic*=mrSample.b;
#endif
const float c_minRoughness=0.04;mat.perceptualRoughness=clamp(mat.perceptualRoughness,c_minRoughness,1.0);mat.metallic=saturate(mat.metallic);mat.alphaRoughness=mat.perceptualRoughness*mat.perceptualRoughness;const vec3 f0=vec3(0.04);mat.diffuseColor=mat.baseColor.rgb*(vec3(1.0)-f0);mat.diffuseColor*=1.0-mat.metallic;mat.specularColor=mix(f0,mat.baseColor.rgb,mat.metallic);highp float reflectance=max(max(mat.specularColor.r,mat.specularColor.g),mat.specularColor.b);highp float reflectance90=saturate(reflectance*25.0);mat.f90=vec3(reflectance90);mat.normal=getNormal();return mat;}float V_GGX(float NdotL,float NdotV,float roughness)
{float a2=roughness*roughness;float GGXV=NdotL*sqrt(NdotV*NdotV*(1.0-a2)+a2);float GGXL=NdotV*sqrt(NdotL*NdotL*(1.0-a2)+a2);return 0.5/(GGXV+GGXL);}float V_GGXFast(float NdotL,float NdotV,float roughness) {float a=roughness;float GGXV=NdotL*(NdotV*(1.0-a)+a);float GGXL=NdotV*(NdotL*(1.0-a)+a);return 0.5/(GGXV+GGXL);}vec3 F_Schlick(vec3 specularColor,vec3 f90,float VdotH)
{return specularColor+(f90-specularColor)*pow(clamp(1.0-VdotH,0.0,1.0),5.0);}vec3 F_SchlickFast(vec3 specularColor,float VdotH)
{float x=1.0-VdotH;float x4=x*x*x*x;return specularColor+(1.0-specularColor)*x4*x;}float D_GGX(highp float NdotH,float alphaRoughness)
{highp float a4=alphaRoughness*alphaRoughness;highp float f=(NdotH*a4-NdotH)*NdotH+1.0;return a4/(PI*f*f);}vec3 diffuseBurley(Material mat,float LdotH,float NdotL,float NdotV)
{float f90=2.0*LdotH*LdotH*mat.alphaRoughness-0.5;return (mat.diffuseColor/PI)*(1.0+f90*pow((1.0-NdotL),5.0))*(1.0+f90*pow((1.0-NdotV),5.0));}vec3 diffuseLambertian(Material mat)
{
#ifdef LIGHTING_3D_MODE
return mat.diffuseColor;
#else
return mat.diffuseColor/PI;
#endif
}vec3 EnvBRDFApprox(vec3 specularColor,float roughness,highp float NdotV)
{vec4 c0=vec4(-1,-0.0275,-0.572,0.022);vec4 c1=vec4(1,0.0425,1.04,-0.04);highp vec4 r=roughness*c0+c1;highp float a004=min(r.x*r.x,exp2(-9.28*NdotV))*r.x+r.y;vec2 AB=vec2(-1.04,1.04)*a004+r.zw;return specularColor*AB.x+AB.y;}vec3 computeIndirectLightContribution(Material mat,float NdotV,vec3 normal)
{vec3 env_light=vec3(0.65,0.65,0.65);
#ifdef LIGHTING_3D_MODE
float ambient_factor=calculate_ambient_directional_factor(normal);env_light=u_lighting_ambient_color*ambient_factor;
#endif
vec3 envBRDF=EnvBRDFApprox(mat.specularColor,mat.perceptualRoughness,NdotV);vec3 indirectSpecular= envBRDF*env_light;vec3 indirectDiffuse=mat.diffuseColor*env_light;return indirectSpecular+indirectDiffuse;}vec3 computeLightContribution(Material mat,vec3 lightPosition,vec3 lightColor)
{highp vec3 n=mat.normal;highp vec3 v=normalize(-v_position_height.xyz);highp vec3 l=normalize(lightPosition);highp vec3 h=normalize(v+l);float NdotV=clamp(abs(dot(n,v)),0.001,1.0);float NdotL=saturate(dot(n,l));highp float NdotH=saturate(dot(n,h));float VdotH=saturate(dot(v,h));vec3 f=F_SchlickFast(mat.specularColor,VdotH);float g=V_GGXFast(NdotL,NdotV,mat.alphaRoughness);float d=D_GGX(NdotH,mat.alphaRoughness);vec3 diffuseTerm=(1.0-f)*diffuseLambertian(mat);vec3 specularTerm=f*g*d;vec3 transformed_normal=vec3(-n.xy,n.z);float lighting_factor;
#ifdef RENDER_SHADOWS
lighting_factor=shadowed_light_factor_normal(transformed_normal,v_pos_light_view_0,v_pos_light_view_1,v_depth_shadows);
#else
lighting_factor=NdotL;
#endif
vec3 directLightColor=(specularTerm+diffuseTerm)*lighting_factor*lightColor;vec3 indirectLightColor=computeIndirectLightContribution(mat,NdotV,transformed_normal);vec3 color=(saturate(directLightColor)+indirectLightColor);float intensityFactor=1.0;
#if !defined(LIGHTING_3D_MODE)
const vec3 luminosityFactor=vec3(0.2126,0.7152,0.0722);float luminance=dot(diffuseTerm,luminosityFactor);intensityFactor=mix((1.0-u_lightintensity),max((1.0-luminance+u_lightintensity),1.0),NdotL);
#endif
color*=intensityFactor;return color;}void main() {vec3 lightDir;vec3 lightColor;
#ifdef LIGHTING_3D_MODE
lightDir=u_lighting_directional_dir;lightDir.xy=-lightDir.xy;lightColor=u_lighting_directional_color;
#else
lightDir=u_lightpos;lightColor=u_lightcolor;
#endif
vec4 finalColor;
#ifdef DIFFUSE_SHADED
vec3 N=getNormal();vec3 baseColor=getBaseColor().rgb;vec3 diffuse=getDiffuseShadedColor(baseColor,N,lightDir,lightColor);
#ifdef HAS_TEXTURE_u_occlusionTexture
float ao=(texture(u_occlusionTexture,uv_2f).r-1.0)*u_aoIntensity+1.0;diffuse*=ao;
#endif
finalColor=vec4(mix(diffuse,baseColor,u_emissive_strength),1.0)*u_opacity;
#else
Material mat=getPBRMaterial();vec3 color=computeLightContribution(mat,lightDir,lightColor);float ao=1.0;
#if defined (HAS_TEXTURE_u_occlusionTexture) && defined(HAS_ATTRIBUTE_a_uv_2f)
#ifdef OCCLUSION_TEXTURE_TRANSFORM
vec2 uv=uv_2f.xy*u_occlusionTextureTransform.zw+u_occlusionTextureTransform.xy;
#else
vec2 uv=uv_2f;
#endif
ao=(texture(u_occlusionTexture,uv).x-1.0)*u_aoIntensity+1.0;color*=ao;
#endif
vec4 emissive=u_emissiveFactor;
#if defined(HAS_TEXTURE_u_emissionTexture) && defined(HAS_ATTRIBUTE_a_uv_2f)
emissive.rgb*=sRGBToLinear(texture(u_emissionTexture,uv_2f).rgb);
#endif
#ifdef APPLY_LUT_ON_GPU
float emissiveFactorLength=max(length(u_emissiveFactor.rgb),0.001);emissive.rgb=sRGBToLinear(applyLUT(u_lutTexture,linearTosRGB(emissive.rgb/emissiveFactorLength).rbg))*emissiveFactorLength;
#endif
color+=emissive.rgb;float opacity=mat.baseColor.w*u_opacity;
#ifdef HAS_ATTRIBUTE_a_feature
float resEmission=v_roughness_metallic_emissive_alpha.z;resEmission*=v_height_based_emission_params.z+v_height_based_emission_params.w*pow(clamp(v_height_based_emission_params.x,0.0,1.0),v_height_based_emission_params.y);vec3 color_mix=v_color_mix.rgb;
#ifdef APPLY_LUT_ON_GPU
color_mix=applyLUT(u_lutTexture,color_mix);
#endif
color=mix(color,color_mix,min(1.0,resEmission));
#ifdef HAS_ATTRIBUTE_a_color_4f
float distance=length(vec2(1.3*max(0.0,abs(color_4f.x)-color_4f.z),color_4f.y));distance+= mix(0.5,0.0,clamp(resEmission-1.0,0.0,1.0));opacity*=v_roughness_metallic_emissive_alpha.w*saturate(1.0-distance*distance);
#endif
#endif
vec3 unlitColor=mat.baseColor.rgb*ao+emissive.rgb;color=mix(color,unlitColor,u_emissive_strength);color=linearTosRGB(color);color*=opacity;finalColor=vec4(color,opacity);
#endif
#ifdef DITHERED_DISCARD
if (abs(u_dithered_discard_threshold) < 1.0) {float ditherValue=fract(52.9829189*fract(0.06711056*gl_FragCoord.x+0.00583715*gl_FragCoord.y));float compareValue=mix(1.0-ditherValue,ditherValue,step(0.0,u_dithered_discard_threshold));if (abs(u_dithered_discard_threshold) < compareValue) {discard;}}
#endif
#ifdef FOG
finalColor=fog_dither(fog_apply_premultiplied(finalColor,v_fog_pos,v_position_height.w));
#endif
#ifdef RENDER_CUTOFF
finalColor*=v_cutoff_opacity;
#endif
glFragColor=finalColor;
#ifdef OVERDRAW_INSPECTOR
glFragColor=vec4(1.0);
#endif
HANDLE_WIREFRAME_DEBUG;}`,`#include "_prelude_fog.vertex.glsl"
#include "_prelude_shadow.vertex.glsl"
#include "_prelude_feature_cutout.vertex.glsl"
in vec3 a_pos_3f;
#pragma mapbox: define-attribute highp vec4 normal_4n
#pragma mapbox: define-attribute highp vec2 uv_2f
#pragma mapbox: define-attribute highp vec3 color_3f
#pragma mapbox: define-attribute highp vec4 color_4f
#pragma mapbox: define-attribute-vertex-shader-only highp uvec2 feature
#define MODEL_PART_COUNT 7u
#define MODEL_PART_STYLE_SIZE_VEC4 28u
#ifdef HAS_ATTRIBUTE_a_feature
struct ModelPartStyle {vec4 color_mix;vec4 rmea;vec4 gradient;float gradient_power;};layout(std140) uniform ModelPartStyleUniform {vec4 part_style[MODEL_PART_STYLE_SIZE_VEC4];} u_model_part_style;uniform vec4 u_model_mesh_params;
#endif
uniform mat4 u_matrix;uniform mat4 u_node_matrix;uniform mat4 u_lighting_matrix;uniform vec3 u_camera_pos;uniform vec4 u_color_mix;
#ifdef INSTANCED_ARRAYS
in vec4 a_normal_matrix0;in vec4 a_normal_matrix1;in vec4 a_normal_matrix2;in vec4 a_normal_matrix3;
#else
uniform highp mat4 u_normal_matrix;
#endif
#ifdef RENDER_SHADOWS
uniform mat4 u_light_matrix_0;uniform mat4 u_light_matrix_1;out highp vec4 v_pos_light_view_0;out highp vec4 v_pos_light_view_1;out float v_depth_shadows;
#endif
out vec4 v_position_height;out lowp vec4 v_color_mix;
#ifdef HAS_ATTRIBUTE_a_feature
out lowp vec4 v_roughness_metallic_emissive_alpha;out mediump vec4 v_height_based_emission_params;
#endif
vec3 sRGBToLinear(vec3 srgbIn) {return pow(srgbIn,vec3(2.2));}
#ifdef HAS_ATTRIBUTE_a_feature
uint decodeModelPartId(uvec2 feature) {uint partId=feature.y & 0xFu;return partId < MODEL_PART_COUNT ? partId : 0u;}vec4 decodeModelVertexColor(uvec2 feature) {uvec4 nibbles=uvec4(feature.x >> 12u,feature.x >> 8u,feature.x >> 4u,feature.x) & 0xFu;return vec4(nibbles*17u)/255.0;}ModelPartStyle readModelPartStyle(uint partId) {uint base=partId*4u;ModelPartStyle style;style.color_mix=u_model_part_style.part_style[base];style.rmea=u_model_part_style.part_style[base+1u];style.gradient=u_model_part_style.part_style[base+2u];style.gradient_power=u_model_part_style.part_style[base+3u].x;return style;}vec3 modelAlbedo(ModelPartStyle style,vec4 vertexColor) {float ambientOcclusion=mix(1.0,vertexColor.a,u_model_mesh_params.z);return ambientOcclusion*mix(vertexColor.rgb,sRGBToLinear(style.color_mix.rgb),style.color_mix.a);}vec4 resolveModelEmissiveGradient(ModelPartStyle style,float height) {float begin=u_model_mesh_params.x+u_model_mesh_params.y*style.gradient.x;float span=u_model_mesh_params.y*(style.gradient.y-style.gradient.x);return vec4((height-begin)/span,style.gradient_power,style.gradient.z,style.gradient.w);}
#endif
void main() {
#pragma mapbox: initialize-attribute highp vec4 normal_4n
#pragma mapbox: initialize-attribute highp vec2 uv_2f
#pragma mapbox: initialize-attribute highp vec3 color_3f
#pragma mapbox: initialize-attribute highp vec4 color_4f
#pragma mapbox: initialize-attribute-custom highp uvec2 feature
highp mat4 normal_matrix;
#ifdef INSTANCED_ARRAYS
normal_matrix=mat4(a_normal_matrix0,a_normal_matrix1,a_normal_matrix2,a_normal_matrix3);
#else
normal_matrix=u_normal_matrix;
#endif
vec3 local_pos;mat3 rs;
#ifdef MODEL_POSITION_ON_GPU
vec3 pos_color=normal_matrix[0].xyz;vec4 translate=normal_matrix[1];vec3 pos_a=floor(pos_color);vec3 rgb=1.05*(pos_color-pos_a);float hidden=float(pos_a.x > EXTENT);float color_mix=pos_a.z/100.0;v_color_mix=vec4(sRGBToLinear(rgb),color_mix);float meter_to_tile=normal_matrix[0].w;vec4 pos=vec4(pos_a.xy,translate.z,1.0);rs[0].x=normal_matrix[1].w;rs[0].yz=normal_matrix[2].xy;rs[1].xy=normal_matrix[2].zw;rs[1].z=normal_matrix[3].x;rs[2].xyz=normal_matrix[3].yzw;vec4 pos_node=u_lighting_matrix*vec4(a_pos_3f,1.0);vec3 rotated_pos_node=rs*pos_node.xyz;vec3 pos_model_tile=(rotated_pos_node+vec3(translate.xy,0.0))*vec3(meter_to_tile,meter_to_tile,1.0);pos.xyz+=pos_model_tile;local_pos=pos.xyz;gl_Position=mix(u_matrix*pos,AWAY,hidden);pos.z*=meter_to_tile;v_position_height.xyz=pos.xyz-u_camera_pos;
#else
local_pos=a_pos_3f;gl_Position=u_matrix*vec4(a_pos_3f,1);v_position_height.xyz=vec3(u_lighting_matrix*vec4(a_pos_3f,1));v_color_mix=vec4(sRGBToLinear(u_color_mix.rgb),u_color_mix.a);
#endif
v_position_height.w=a_pos_3f.z;
#ifdef HAS_ATTRIBUTE_a_feature
ModelPartStyle part_style=readModelPartStyle(decodeModelPartId(feature));v_color_mix=vec4(modelAlbedo(part_style,decodeModelVertexColor(feature)),1.0);v_roughness_metallic_emissive_alpha=part_style.rmea;v_height_based_emission_params=resolveModelEmissiveGradient(part_style,a_pos_3f.z);
#endif
#ifdef FOG
v_fog_pos=fog_position(local_pos);
#endif
#ifdef RENDER_CUTOFF
v_cutoff_opacity=cutoff_opacity(u_cutoff_params,native_clip_z_to_cutoff_depth(gl_Position.z,gl_Position.w));
#endif
#ifdef HAS_ATTRIBUTE_a_normal_4n
#ifdef MODEL_POSITION_ON_GPU
float x_squared_scale=dot(rs[0],rs[0]);float y_squared_scale=dot(rs[1],rs[1]);float z_squared_scale=dot(rs[2],rs[2]);vec3 squared_scale=vec3(x_squared_scale,y_squared_scale,z_squared_scale);normal_4n=vec4(rs*((u_lighting_matrix*vec4(normal_4n.xyz,0.0)).xyz/squared_scale),0.0);normal_4n=normalize(normal_4n);
#else
normal_4n=vec4((normal_matrix*vec4(normal_4n.xyz,0)).xyz,0.0);
#endif
#endif
#ifdef HAS_ATTRIBUTE_a_feature
#ifdef HAS_ATTRIBUTE_a_color_4f
v_roughness_metallic_emissive_alpha.w=clamp(color_4f.a*v_roughness_metallic_emissive_alpha.w*(v_roughness_metallic_emissive_alpha.z-1.0),0.0,1.0);
#endif
#endif
#ifdef RENDER_SHADOWS
vec4 shadow_pos=u_node_matrix*vec4(local_pos,1.0);
#ifdef NORMAL_OFFSET
#ifdef HAS_ATTRIBUTE_a_normal_4n
#ifdef MODEL_POSITION_ON_GPU
vec3 offset=shadow_normal_offset(vec3(-normal_4n.xy,normal_4n.z));shadow_pos.xyz+=offset*shadow_normal_offset_multiplier0();
#else
vec3 offset=shadow_normal_offset_model(normal_4n.xyz);shadow_pos.xyz+=offset*shadow_normal_offset_multiplier0();
#endif
#endif
#endif
v_pos_light_view_0=u_light_matrix_0*shadow_pos;v_pos_light_view_1=u_light_matrix_1*shadow_pos;v_depth_shadows=gl_Position.w;
#endif
}`),modelDepth:D(`void main() {}`,`in vec3 a_pos_3f;uniform mat4 u_matrix;
#ifdef MODEL_POSITION_ON_GPU
#ifdef INSTANCED_ARRAYS
in vec4 a_normal_matrix0;in vec4 a_normal_matrix1;in vec4 a_normal_matrix2;in vec4 a_normal_matrix3;
#else
uniform highp mat4 u_instance;
#endif
uniform highp mat4 u_node_matrix;
#endif
void main() {
#ifdef MODEL_POSITION_ON_GPU
highp mat4 instance;
#ifdef INSTANCED_ARRAYS
instance=mat4(a_normal_matrix0,a_normal_matrix1,a_normal_matrix2,a_normal_matrix3);
#else
instance=u_instance;
#endif
vec3 pos_color=instance[0].xyz;vec4 translate=instance[1];vec3 pos_a=floor(pos_color);float hidden=float(pos_a.x > EXTENT);float meter_to_tile=instance[0].w;vec4 pos=vec4(pos_a.xy,translate.z,1.0);mat3 rs;rs[0].x=instance[1].w;rs[0].yz=instance[2].xy;rs[1].xy=instance[2].zw;rs[1].z=instance[3].x;rs[2].xyz=instance[3].yzw;vec4 pos_node=u_node_matrix*vec4(a_pos_3f,1.0);vec3 rotated_pos_node=rs*pos_node.xyz;vec3 pos_model_tile=(rotated_pos_node+vec3(translate.xy,0.0))*vec3(meter_to_tile,meter_to_tile,1.0);pos.xyz+=pos_model_tile;gl_Position=mix(u_matrix*pos,AWAY,hidden);
#else
gl_Position=u_matrix*vec4(a_pos_3f,1);
#endif
}`),fillExtrusionDepth:D(`void main() {}`,`#include "_prelude_terrain.vertex.glsl"
#include "_prelude_material_table.vertex.glsl"
uniform mat4 u_matrix;uniform float u_edge_radius;uniform float u_width_scale;uniform float u_vertical_scale;
#ifdef TERRAIN
uniform int u_height_type;uniform int u_base_type;
#endif
in ivec4 a_pos_normal_ed;
#if defined(HAS_CENTROID) || defined(TERRAIN)
in uvec2 a_centroid_pos;
#endif
#ifdef RENDER_WALL_MODE
in ivec4 a_join_normal_inside;
#endif
#pragma mapbox: define highp float base
#pragma mapbox: define highp float height
#pragma mapbox: define highp float line_width
#pragma mapbox: define highp vec4 color
void main() {DECLARE_MATERIAL_TABLE_INFO
#pragma mapbox: initialize highp float base
#pragma mapbox: initialize highp float height
#pragma mapbox: initialize highp float line_width
#pragma mapbox: initialize highp vec4 color
base*=u_vertical_scale;height*=u_vertical_scale;vec3 top_up_ny=vec3(a_pos_normal_ed.xyz & 1);vec3 pos_nx=vec3(a_pos_normal_ed.xyz >> 1);base=max(0.0,base);height=max(0.0,top_up_ny.y==0.0 && top_up_ny.x==1.0 ? height-u_edge_radius : height);float t=top_up_ny.x;vec2 centroid_pos=vec2(0.0);
#if defined(HAS_CENTROID) || defined(TERRAIN)
centroid_pos=vec2(a_centroid_pos);
#endif
vec3 pos;
#ifdef TERRAIN
bool is_flat_height=centroid_pos.x !=0.0 && u_height_type==1;bool is_flat_base=centroid_pos.x !=0.0 && u_base_type==1;float ele=elevation(pos_nx.xy);bool is_elevation_encoded=centroid_pos.y==0.0 || (centroid_pos.y > 0.0 && int(centroid_pos.y)-(int(centroid_pos.y)/8)*8==7);float c_ele=is_flat_height || is_flat_base ? (is_elevation_encoded ? elevationFromUint16(centroid_pos.x) : flatElevation(centroid_pos)) : ele;float h_height=is_flat_height ? max(c_ele+height,ele+base+2.0) : ele+height;float h_base=is_flat_base ? max(c_ele+base,ele+base) : ele+(base==0.0 ?-5.0 : base);float h=t > 0.0 ? max(h_base,h_height) : h_base;pos=vec3(pos_nx.xy,h);
#else
pos=vec3(pos_nx.xy,t > 0.0 ? height : base);
#endif
#ifdef RENDER_WALL_MODE
vec3 join_normal_inside=vec3(a_join_normal_inside);vec2 wall_offset=u_width_scale*line_width*(join_normal_inside.xy/EXTENT);pos.xy+=(1.0-join_normal_inside.z)*wall_offset*0.5;pos.xy-=join_normal_inside.z*wall_offset*0.5;
#endif
float hidden=float((centroid_pos.x==0.0 && centroid_pos.y==1.0) || (color.a==0.0));gl_Position=mix(u_matrix*vec4(pos,1),AWAY,hidden);}`),fillExtrusionGroundEffect:D(`uniform highp float u_ao_pass;uniform highp float u_opacity;uniform highp float u_flood_light_intensity;uniform highp vec3 u_flood_light_color;uniform highp float u_attenuation;uniform sampler2D u_fb;uniform float u_fb_size;
#ifdef SDF_SUBPASS
in highp vec2 v_pos;in highp vec4 v_line_segment;in highp float v_flood_light_radius_tile;in highp vec2 v_ao;float line_df(highp vec2 a,highp vec2 b,highp vec2 p) {highp vec2 ba=b-a;highp vec2 pa=p-a;highp float r=clamp(dot(pa,ba)/dot(ba,ba),0.0,1.0);return length(pa-r*ba);}
#ifdef FOG
in highp float v_fog;
#endif
#endif
void main() {
#ifdef CLEAR_SUBPASS
vec4 color=vec4(1.0);
#ifdef CLEAR_FROM_TEXTURE
color=texture(u_fb,gl_FragCoord.xy/vec2(u_fb_size));
#endif
glFragColor=color;
#else
#ifdef SDF_SUBPASS
highp float d=line_df(v_line_segment.xy,v_line_segment.zw,v_pos);highp float effect_radius=mix(v_flood_light_radius_tile,v_ao.y,u_ao_pass);d/=effect_radius;d=min(d,1.0);d=1.0-pow(1.0-d,u_attenuation);highp float effect_intensity=mix(u_flood_light_intensity,v_ao.x,u_ao_pass);highp float fog=1.0;
#ifdef FOG
fog=v_fog;
#endif
#ifdef RENDER_CUTOFF
fog*=v_cutoff_opacity;
#endif
glFragColor=vec4(vec3(0.0),mix(1.0,d,effect_intensity*u_opacity*fog));
#else
#ifdef USE_MRT1
glFragColor=vec4(0.0);out_Target1=vec4(1.0-texture(u_fb,gl_FragCoord.xy/vec2(u_fb_size)).a,0.0,0.0,0.0);
#else
vec4 color=mix(vec4(u_flood_light_color,1.0),vec4(vec3(0.0),1.0),u_ao_pass);
#ifdef OVERDRAW_INSPECTOR
color=vec4(1.0);
#endif
glFragColor=color;
#endif
#endif
HANDLE_WIREFRAME_DEBUG;
#endif
}`,`#include "_prelude_fog.vertex.glsl"
in highp ivec4 a_pos_end;in highp int a_angular_offset_factor;in highp uint a_hidden_by_landmark;
#ifdef SDF_SUBPASS
out highp vec2 v_pos;out highp vec4 v_line_segment;out highp float v_flood_light_radius_tile;out highp vec2 v_ao;
#ifdef FOG
out highp float v_fog;
#endif
#endif
uniform highp float u_flood_light_intensity;uniform highp mat4 u_matrix;uniform highp float u_ao_pass;uniform highp float u_meter_to_tile;uniform highp float u_edge_radius;uniform highp float u_dynamic_offset;uniform highp vec2 u_ao;
#pragma mapbox: define highp float flood_light_ground_radius
const float TANGENT_CUTOFF=4.0;const float NORM=32767.0;void main() {
#pragma mapbox: initialize highp float flood_light_ground_radius
vec4 pos_end=vec4(a_pos_end);vec2 p=pos_end.xy;vec2 q=floor(pos_end.zw*0.5);vec2 start_bottom=pos_end.zw-q*2.0;float fl_ground_radius=abs(flood_light_ground_radius);float direction=flood_light_ground_radius < 0.0 ?-1.0 : 1.0;float flood_radius_tile=fl_ground_radius*u_meter_to_tile;vec2 v=normalize(q-p);float ao_radius=u_ao.y/3.5;float effect_radius=mix(flood_radius_tile,ao_radius,u_ao_pass)+u_edge_radius;float angular_offset_factor=float(a_angular_offset_factor)/NORM*TANGENT_CUTOFF;float angular_offset=direction*angular_offset_factor*effect_radius;float top=1.0-start_bottom.y;float side=(0.5-start_bottom.x)*2.0;vec2 extrusion_parallel=v*side*mix(u_dynamic_offset,angular_offset,top);vec2 perp=vec2(v.y,-v.x);vec2 extrusion_perp=direction*perp*effect_radius*top;vec3 pos=vec3(mix(q,p,start_bottom.x),0.0);pos.xy+=extrusion_parallel+extrusion_perp;
#ifdef SDF_SUBPASS
v_pos=pos.xy;v_line_segment=vec4(p,q)+perp.xyxy*u_edge_radius;v_flood_light_radius_tile=flood_radius_tile;v_ao=vec2(u_ao.x,ao_radius);
#ifdef FOG
v_fog_pos=fog_position(pos);v_fog=1.0-fog(v_fog_pos);
#endif
#endif
float hidden_by_landmark=0.0;
#ifdef HAS_CENTROID
hidden_by_landmark=float(a_hidden_by_landmark);
#endif
float isFloodlit=float(fl_ground_radius > 0.0 && u_flood_light_intensity > 0.0);float hidden=mix(1.0-isFloodlit,isFloodlit,u_ao_pass);hidden+=hidden_by_landmark;gl_Position=mix(u_matrix*vec4(pos,1.0),AWAY,float(hidden > 0.0));
#if defined(SDF_SUBPASS) && defined(RENDER_CUTOFF)
v_cutoff_opacity=cutoff_opacity(u_cutoff_params,native_clip_z_to_cutoff_depth(gl_Position.z,gl_Position.w));
#endif
}`),groundShadow:D(`#include "_prelude_shadow.fragment.glsl"
#include "_prelude_indicator_cutout.fragment.glsl"
#include "_prelude_feature_cutout.fragment.glsl"
precision highp float;uniform vec3 u_ground_shadow_factor;in vec4 v_pos_light_view_0;in vec4 v_pos_light_view_1;
#ifdef FOG
in float v_fog_opacity;
#endif
void main() {float light=shadowed_light_factor_plane_bias(v_pos_light_view_0,v_pos_light_view_1,1.0/gl_FragCoord.w);vec3 shadow=mix(u_ground_shadow_factor,vec3(1.0),light);
#ifdef RENDER_CUTOFF
shadow=mix(vec3(1.0),shadow,cutoff_opacity(u_cutoff_params,1.0/gl_FragCoord.w));
#endif
#ifdef FOG
shadow=mix(shadow,vec3(1.0),v_fog_opacity);
#endif
glFragColor=vec4(shadow,1.0);}`,`#include "_prelude_fog.vertex.glsl"
uniform mat4 u_matrix;uniform mat4 u_light_matrix_0;uniform mat4 u_light_matrix_1;in ivec2 a_pos;out vec4 v_pos_light_view_0;out vec4 v_pos_light_view_1;
#ifdef FOG
out float v_fog_opacity;
#endif
void main() {gl_Position=u_matrix*vec4(a_pos,0.0,1.0);v_pos_light_view_0=u_light_matrix_0*vec4(a_pos,0.0,1.0);v_pos_light_view_1=u_light_matrix_1*vec4(a_pos,0.0,1.0);
#ifdef FOG
v_fog_pos=fog_position(vec2(a_pos));v_fog_opacity=fog(v_fog_pos);
#endif
}`)},ss=(e,t)=>({u_matrix:e,u_ground_shadow_factor:t}),cs={model:e=>({u_matrix:new U(e),u_lighting_matrix:new U(e),u_normal_matrix:new U(e),u_node_matrix:new U(e),u_lightpos:new cn(e),u_lightintensity:new i(e),u_lightcolor:new cn(e),u_camera_pos:new cn(e),u_opacity:new i(e),u_baseColorFactor:new tt(e),u_emissiveFactor:new tt(e),u_metallicFactor:new i(e),u_roughnessFactor:new i(e),u_alphaMask:new L(e),u_alphaCutoff:new i(e),u_baseColorTexture:new L(e),u_metallicRoughnessTexture:new L(e),u_normalTexture:new L(e),u_occlusionTexture:new L(e),u_emissionTexture:new L(e),u_lutTexture:new L(e),u_color_mix:new tt(e),u_aoIntensity:new i(e),u_emissive_strength:new i(e),u_occlusionTextureTransform:new tt(e),u_dithered_discard_threshold:new i(e),u_model_mesh_params:new tt(e)}),modelDepth:e=>({u_matrix:new U(e),u_instance:new U(e),u_node_matrix:new U(e)}),groundShadow:e=>({u_matrix:new U(e),u_ground_shadow_factor:new cn(e)}),fillExtrusionDepth:k,fillExtrusionGroundEffect:ti},ls=[];function us(e){return ls[e]=ls[e]||new Float64Array(16)}var ds=[],ec=new Float32Array(16),tc=class{constructor(e,t){this.aabb=e,this.lastCascade=t}},nc=class{add(e,t){let n=this.receivers[e.key];n===void 0?this.receivers[e.key]=new tc(t,null):(n.aabb.min[0]=Math.min(n.aabb.min[0],t.min[0]),n.aabb.min[1]=Math.min(n.aabb.min[1],t.min[1]),n.aabb.min[2]=Math.min(n.aabb.min[2],t.min[2]),n.aabb.max[0]=Math.max(n.aabb.max[0],t.max[0]),n.aabb.max[1]=Math.max(n.aabb.max[1],t.max[1]),n.aabb.max[2]=Math.max(n.aabb.max[2],t.max[2]))}clear(){this.receivers={}}get(e){return this.receivers[e.key]}computeRequiredCascades(e,t,n){let r=c.fromPoints(e.points),i=0;for(let e in this.receivers){let a=this.receivers[e];if(!a||!r.intersectsAabb(a.aabb))continue;a.aabb.min=r.closestPoint(a.aabb.min),a.aabb.max=r.closestPoint(a.aabb.max);let o=a.aabb.getCorners();for(let e=0;e<n.length;e++){let r=!0;for(let i of o){let a=[i[0]*t,i[1]*t,i[2]];if(H(a,a,n[e].matrix),a[0]<-1||a[0]>1||a[1]<-1||a[1]>1){r=!1;break}}if(a.lastCascade=e,i=Math.max(i,e),r)break}}return i+1}};function rc(e,t,n){let r=oe([],n,t),i=oe([],e,t),a=er([],r,i),o=at(a);return o===0?[0,0,1,0]:(B(a,a,1/o),[a[0],a[1],a[2],-un(a,t)])}function ic(e,t,r,i,a,o){let c=e.zoom,l=e.scale,u=e.worldSize,d=1/u,f=e.aspect,m=Math.sqrt(1+f*f)*Math.tan(.5*e.fovX),h=m*m,g=i-r,_=i+r,v,y;h>g/_?(v=i,y=i*m):(v=.5*_*(1+h),y=.5*Math.sqrt(g*g+2*(i*i+r*r)*h+_*_*h*h));let b=e.projection.pixelsPerMeter(e.center.lat,u),x=e._camera.getCameraToWorldMercator(),C=[0,0,-v*d];H(C,C,x);let T=y*d,E=function(t){return t[0]/=l,t[1]/=l,t[2]=s(t[2],e._center.lat),t},D=e._edgeInsets;if(!(D.left===0&&D.top===0&&D.right===0&&D.bottom===0||D.left===D.right&&D.top===D.bottom)){let t=e._camera.getWorldToCamera(e.worldSize,e.projection.zAxisUnit===`meters`?b:1),a=e._camera.getCameraToClipPerspective(e._fov,e.width/e.height,r,i);a[8]=2*-e.centerOffset.x/e.width,a[9]=2*e.centerOffset.y/e.height;let o=new Float64Array(16);re(o,a,t);let s=new Float64Array(16);S(s,o);let l=R.fromInvProjectionMatrix(s,u,c,!0);for(let e of l.points){let t=E(e);T=Math.max(T,n(dt([],C,t)))}}T*=a/(a-1);let O=Math.acos(t[2]),k=Math.atan2(-t[0],-t[1]),A=new de;A.position=C,A.setPitchBearing(O,k);let ee=A.getWorldToCamera(u,b),j=T*u,te=Math.min(e._mercatorZfromZoom(17)*u*-2,-2*j),M=A.getCameraToClipOrthographic(-j,j,-j,j,te,(j+o*b)/t[2]),N=new Float64Array(16);w(N,M,ee);let P=dn(Math.floor(1e6*C[0])/1e6*u,Math.floor(1e6*C[1])/1e6*u,0),ne=.5*a,F=[0,0,0];H(F,P,N),B(F,F,ne);let I=[Math.floor(F[0]),Math.floor(F[1]),Math.floor(F[2])],L=[0,0,0];oe(L,F,I),B(L,L,-1/ne);let ie=new Float64Array(16);return ae(ie),p(ie,ie,L),w(N,ie,N),[N,j]}var ac={loaded:!0,drawModels:function(e,t,n,r){if(e.renderPass===`opaque`)return;let i=n.paint.get(`model-opacity`).constantOr(1),o=n.paint.get(`model-elevation-reference`),s=o===`ground`,l=o===`ground`;if(i===0)return;let u=n.paint.get(`model-cast-shadows`);if(e.renderPass===`shadow`&&(!u||e.terrain&&i<.65&&n.getPaintPropertyValue(`model-opacity`).expression instanceof ee))return;let f=e.shadowRenderer,p=n.paint.get(`model-receive-shadows`);f&&(f.useNormalOffset=!0,p||(f.enabled=!1));let h=()=>{f&&(f.useNormalOffset=!0,p||(f.enabled=!0))},_=t.getSource();if(e.renderPass===`light-beam`&&_.type!==`batched-model`)return;if(_.type===`vector`||_.type===`geojson`)return function(e,t,n,r,i){let a=e.transform,o=a.projection.name===`globe`,s=a.getFreeCameraOptions().position;if(!e.modelManager)return;let c=e.modelManager;n.modelManager=c;let l=e.shadowRenderer,u=n.getLayoutPropertyValue(`model-id`);if(u.value===void 0)return;let f={...n.layout.get(`model-id`).parameters},p=e.style.order.indexOf(n.fqid),h=n.paint.get(`model-opacity`).constantOr(1),g=ai(e,n);for(let _ of r){let r=t.getTile(_).getBucket(n);if(!r||r.projection.name!==a.projection.name)continue;let v=r.getModelUris();v&&!r.modelsRequested&&(c.addModelsFromBucket(v,i),r.modelsRequested=!0),f.zoom=o?_.overscaledZ:es(_,a,s);let b=u.possiblyEvaluate(f);if(uo(e,r,_),$.shadowUniformsInitialized=!1,$.useSingleShadowCascade=!!l&&l.getMaxCascadeForTile(_.toUnwrapped())===0,e.renderPass===`shadow`&&l){if(e.currentShadowCascade===1&&r.isInsideFirstShadowMapFrustum)continue;let t=a.calculatePosMatrix(_.toUnwrapped());if($.tileMatrix.set(t),$.shadowTileMatrix.set(l.calculateShadowPassMatrixFromMatrix(t)),$.aabb.min=[0,0,0],$.aabb.max[0]=$.aabb.max[1]=8192,$.aabb.max[2]=0,rs(r,$,e,n.scope))continue}let x=1<<_.canonical.z,S=[((s.x-_.wrap)*x-_.canonical.x)*P,(s.y*x-_.canonical.y)*P,s.z*x*P];e.conflationActive&&Object.keys(r.instancesPerModel).length>0&&e.style.isLayerClipped(n,t.getSource())&&r.updateReplacement(_,e.replacementSource,p,n.scope)&&(r.uploaded=!1,r.upload(e.context));let w=0,T=[],E=[],D=[];for(let t in r.instancesPerModel){let a=r.instancesPerModel[t];a.features.length>0&&!o&&(t=b.evaluate(a.features[0].feature,{}));let l=c.getModel(t,i);if(l||c.hasURLBeenRequested(t)||r.modelUris.includes(t)||(r.modelUris.push(t),r.modelsRequested=!1),l&&l.uploaded){if(o){let t=B([],[s.x,s.y,s.z],e.transform.worldSize);d(t,t);for(let n=0;n<a.instancedDataArray.length;++n){let i=[0,0,0],o=[1,1,1],s=m(),c=a.tileCoordinatesForInstance(n),u=a.transformForInstance(n);tr(o,u),y(s,u),te(i,s);let d=a.translationForInstance(n),f=new N(0,0);ci(r.canonical,f,c.x,c.y);let p=ie();or(p,l,e.transform,f,i,o,d,!0,!1,!1);let g=a.colorForInstance(n),_=C([],t),v=ot(f.lat,e.transform.zoom),b=ut([],[1,1,1/v]);D.push({zScaleMatrix:b,negCameraPosMatrix:_});for(let t of l.nodes)io(e,t,p,e.transform.expandedFarZProjMatrix,w,T,E,l.materialOverrides,h,g);++w}}else{for(let t of l.nodes)ts(e,n,g,t,a,S,_,$);e.options.showModelBounds&&e.renderPass===`translucent`&&W.drawInstancedModelBounds&&W.drawInstancedModelBounds(e,l.aabb,a.instancedDataArray,_)}}}if(o){if(e.renderPass===`shadow`){for(let t of E)ao(t.mesh,t.nodeModelMatrix,e,n);for(let t of T)ao(t.mesh,t.nodeModelMatrix,e,n)}else lo(e,n,T,E,D)}}}(e,t,n,r,ro(e,n)),void h();if(!_.loaded())return;if(_.type===`batched-model`)return function(e,t,n,r){n.resetLayerRenderingStats(e);let i=e.context,o=e.transform,s=e.style.fog,l=e.shadowRenderer;if(o.projection.name!==`mercator`)return void ne(`Drawing 3D landmark models for ${o.projection.name} projection is not yet implemented`);let u=e.transform.getFreeCameraOptions().position,f=B([],[u.x,u.y,u.z],e.transform.worldSize),p=d([],f),m=C(new Float64Array(16),p),h=ot(o.center.lat,o.zoom),_=1/h,v=ut(new Float64Array(16),[1,1,_]),y=w(new Float64Array(16),m,v),b=n.paint.get(`model-opacity`).constantOr(1),x=ai(e,n),T=e.renderPass===`shadow`,E=s&&!T?la(o):null,D=new I(i.gl.LEQUAL,I.ReadWrite,e.depthRangeFor3D),O=new I(i.gl.LEQUAL,I.ReadOnly,e.depthRangeFor3D),k=new c([1/0,1/0,1/0],[-1/0,-1/0,-1/0]),ee=e.renderPass===`light-beam`,te=n.paint.get(`model-color-use-theme`).constantOr(`default`)===`none`,M=T&&l?l.getCurrentCascadeFrustum():o.getFrustum(o.scaleZoom(o.worldSize)),N=n.paint.get(`model-front-cutoff`),P=N[2]<1,re=ln(e,n.paint.get(`model-cutoff-fade-range`)),F=n.getLayerRenderingStats();(function(e,t,n,r){let i=e.terrain?e.terrain.exaggeration():0,a=e.transform.zoom;for(let o of r){let r=t.getTile(o).getBucket(n);r&&(r.setFilter(n.filter),e.conflationActive&&r.updateReplacement(o,e.replacementSource),r.evaluateTransform(e,n),e.terrain&&i>0&&r.elevationUpdate(e.terrain,i,o,n.source),r.needsReEvaluation(e,a,n)&&r.evaluate(n))}})(e,t,n,r),function(){let c=new Map,u,d,p;P?(u=r.length-1,p=d=-1):(u=0,d=r.length,p=1);let m=en(),_=new A(0,0);for(let v=u;v!==d;v+=p){let u=r[v],d=t.getTile(u).getBucket(n);if(!d||!d.uploaded)continue;let p=!1;!T&&l&&l.enabled&&(p=l.getMaxCascadeForTile(u.toUnwrapped())===0);let C=o.calculatePosMatrix(u.toUnwrapped()),A=!!(d.modelTraits&rr.HasMapboxMeshFeatures);w(ui,o.expandedFarZProjMatrix,C),w(Z,y,C),S(Z,Z),g(Z,Z);let ne=!T&&l&&l.enabled?l.computeCascadeTileMatrices(C):null;!T&&P&&(S(X,C),H(m,f,X),_.x=m[0],_.y=m[1]);let I=1/sn(u.canonical),L=[];d.setFilter(n.filter);for(let t of d.getNodesInfo()){if(t.hiddenByReplacement||!t.node.meshes)continue;let n=t.node,r=0;e.terrain&&n.elevation&&(r=n.elevation*e.terrain.exaggeration());let i=t.aabb,a=k.min,s=k.max;a[0]=i.min[0],a[1]=i.min[1],a[2]=i.min[2]+r,s[0]=i.max[0],s[1]=i.max[1],s[2]=i.max[2]+r,H(a,a,C),H(s,s,C);let c=t.evaluatedScale;if(c[0]<=1&&c[1]<=1&&c[2]<=1&&k.intersects(M)===0)continue;if(!T){ra[0]=.5*(a[0]+s[0]),ra[1]=.5*(a[1]+s[1]),ra[2]=.5*(a[2]+s[2]);let n=it(f,ra)*h,r=e._debugParams.lodSwitchDistance,i=r>=0;if(i&&r>=9999)t.targetLod=0;else{let o;if(i)o=r;else{let e=(s[2]-a[2])*h*c[2],t=Math.max(s[0]-a[0],s[1]-a[1])*h*Math.max(c[0],c[1]),n;n=e>=30?1:t>=80?.5:Math.max(e,t)>=20?.25:0,o=2e3+3e3*n}ns(t,n,Math.min(e.frameTimeDelta,1e3/30),o,e._debugParams.lodSwitchFadeDuration)}}if(!T&&P){let e=1/6;t.cameraCollisionOpacity=f[0]>a[0]&&f[0]<s[0]&&f[1]>a[1]&&f[1]<s[1]&&f[2]*h<s[2]&&n.footprint&&ce(_,n.footprint)?Math.max(t.cameraCollisionOpacity-e,0):Math.min(1,t.cameraCollisionOpacity+e)}let l=n.anchor?n.anchor[0]:0,u=n.anchor?n.anchor[1]:0,d=[l*(c[0]-1)+t.evaluatedTranslation[0]*I,u*(c[1]-1)+t.evaluatedTranslation[1]*I,r+t.evaluatedTranslation[2]],p=ua(aa,C,d,c);H(Q,j(Q,l,u,r),n.globalMatrix),H(Q,Q,p);let m=o.expandedFarZProjMatrix,g=m[2]*Q[0]+m[6]*Q[1]+m[10]*Q[2]+m[14];n.hidden=!1;let v=b;T||(P&&(v*=t.cameraCollisionOpacity,v*=as(p,o,t.aabb,N)),v*=is(re,g)),v===0?n.hidden=!0:L.push({nodeInfo:t,depth:g,opacity:v,tileTranslation:d})}T||L.sort((e,t)=>!P||e.opacity===1&&t.opacity===1?e.depth<t.depth?-1:1:e.opacity===1?-1:t.opacity===1?1:e.depth>t.depth?-1:1);for(let t of L){let{nodeInfo:r,tileTranslation:u,opacity:d}=t,{node:f,evaluatedScale:m}=r,h=null;if(e._debugParams.show3DModelFootprints&&f.footprint){let e=f.id||f.name||`footprint`;if(!c.has(e)){let t=ua(new Float64Array(16),ui,u,m);c.set(e,{node:f,mvp:t})}}let g=A?0:r.emissiveStrength,_=r.targetLod,v=f.lodMeshes&&f.lodMeshes.length>0,b=v&&_>0&&_<1;if(T&&v&&Math.round(_)===1)continue;let S=ua(aa,C,u,m);w(S,S,f.globalMatrix);let k=E?w(li,E,S):null,j=T&&l?l.calculateShadowPassMatrixFromMatrix(S):null;T||(w(ea,o.expandedFarZProjMatrix,S),w(Y,y,S),ta[0]=1/m[0],ta[1]=-1/m[1],ta[2]=1/m[2],a(X,Z,ta));let M=b?2:1,N=v&&Math.round(_)===1;for(let t=0;t<M;++t){let a=b?t===1:N,c=a?f.lodMeshes:f.meshes,v=b?a?-_:1-_:1;for(let t=0;t<c.length;++t){let _=c[t],y=!a&&t===f.lightMeshIndex,C=ea;if(y){if(!ee&&!e.terrain&&e.shadowRenderer){e.currentLayer<e.firstLightBeamLayer&&(e.firstLightBeamLayer=e.currentLayer);continue}C=ua(di,ui,u,m)}else if(ee)continue;if(T){F&&(F.numRenderedVerticesInShadowPass+=_.vertexArray.length),ao(_,S,e,n,j);continue}F&&(F.numRenderedVerticesInTransparentPass+=_.vertexArray.length);let w={defines:[]},E=[],M=!!_.normalBuffer;l&&(l.useNormalOffset=M);let N=eo(r,_);if(to(w.defines,E,_,e,te?null:n.lut,N),A||w.defines.push(`DIFFUSE_SHADED`),p&&w.defines.push(`SHADOWS_SINGLE_CASCADE`),s&&o.projection.name!==`globe`){let e=_.aabb.min,t=_.aabb.max,[n,r]=s.getOpacityForBounds(k,e[0],e[1],t[0],t[1]);w.overrideFog=n>=.05||r>=.05}let P=_.material,re;P.occlusionTexture&&P.occlusionTexture.offsetScale&&(re=P.occlusionTexture.offsetScale,w.defines.push(`OCCLUSION_TEXTURE_TRANSFORM`)),b&&w.defines.push(`DITHERED_DISCARD`);let I=e.getOrCreateProgram(`model`,w);if(l&&l.enabled){if(h!==M){for(let e=0;e<ne.length;e++)ua(ca[e]=ca[e]||new Float64Array(16),ne[e],u,m);l.setupShadowsFromCascadeMatrices(ca,I,M),h=M}else I.setShadowUniformValues(i,l.getShadowUniformValues())}e.uploadCommonUniforms(i,I,null,k);let L=P.pbrMetallicRoughness;L.metallicFactor=.9,L.roughnessFactor=.5;let R=oi(C,Y,X,f.globalMatrix,x,d,P,g,sa,re,void 0,void 0,v);R.u_model_mesh_params=da(_,f,y,a),N&&N.bind(i,I.program),!y&&(r.hasTranslucentParts||d<1)&&I.draw(e,i.gl.TRIANGLES,D,J.disabled,q.disabled,K.backCCW,R,n.id,_.vertexBuffer,_.indexBuffer,_.segments,n.paint,e.transform.zoom,void 0,E),I.draw(e,i.gl.TRIANGLES,y?O:D,J.disabled,y||d<1||r.hasTranslucentParts?q.alphaBlended:q.unblended,K.backCCW,R,n.id,_.vertexBuffer,_.indexBuffer,_.segments,n.paint,e.transform.zoom,void 0,E)}}if(e.options.showModelBounds&&!T&&!ee&&W.drawModelBounds)for(let t=0;t<f.meshes.length;++t)t!==f.lightMeshIndex&&W.drawModelBounds(e,f.meshes[t].aabb,ea)}}if(e._debugParams.show3DModelFootprints&&c.size>0){let t=Array.from(c.keys()).sort();for(let n of t){let{node:t,mvp:r}=c.get(n);oo(e,0,t,r)}}}()}(e,t,n,r),void h();if(_.type!==`model`)return;let v=_.getModels(),b=[],x=e.transform.getFreeCameraOptions().position,T=B([],[x.x,x.y,x.z],e.transform.worldSize);d(T,T);let E=[],D=[],O=0;for(let r of v){let i=t.getFeatureState(``,r.id),a={type:`Unknown`,id:r.id,properties:r.featureProperties},o=n.paint.get(`model-rotation`).evaluate(a,i),c=n.paint.get(`model-scale`).evaluate(a,i),u=n.paint.get(`model-translation`).evaluate(a,i),d=n.paint.get(`model-opacity`).evaluate(a,i);so(n,r.id,i,r.featureProperties,r.nodeOverrideNames,r.nodeOverrides),co(n,r.id,i,r.featureProperties,r.materialOverrideNames,r.materialOverrides),r.nodeOverrides.size>0&&r.computeBoundsAndApplyParent(),r.computeModelMatrix(e,o,c,u,l,s,!1);let f=C([],T),p=ot(r.position.lat,e.transform.zoom),m=ut([],[1,1,1/p]);b.push({zScaleMatrix:m,negCameraPosMatrix:f});for(let t of r.nodes)io(e,t,r.matrix,e.transform.expandedFarZProjMatrix,O,E,D,r.materialOverrides,d,void 0,r.lightOverrides);O++}if(E.sort((e,t)=>t.depth-e.depth),e.renderPass!==`shadow`){if(e._debugParams.show3DModelFootprints){let t=e.transform.projMatrix,n=new Map,r=(e,r)=>{if(e.footprint){let i=e.id||e.name||`footprint`;if(!n.has(i)){let a=w([],t,r);n.set(i,{node:e,mvp:a})}}};for(let e of D)r(e.node,e.modelMatrix);for(let e of E)r(e.node,e.modelMatrix);let i=Array.from(n.keys()).sort();for(let t of i){let{node:r,mvp:i}=n.get(t);oo(e,0,r,i)}}lo(e,n,E,D,b),h()}else{for(let t of D)ao(t.mesh,t.nodeModelMatrix,e,n);for(let t of E)ao(t.mesh,t.nodeModelMatrix,e,n);h()}},prepare:function(e,t,n){let r=t.getSource();if(!r.loaded())return;if(r.type===`vector`||r.type===`geojson`)return void(n.modelManager&&n.modelManager.upload(n,ro(n,e)));if(r.type===`batched-model`||r.type!==`model`)return;let i=r.getModels();for(let e of i)e.upload(n.context)},shaders:os,programUniforms:cs,ShadowRenderer:class{constructor(e){this.painter=e,this._enabled=!1,this._drawShadowAfterLayer=-1,this._numCascadesToRender=0,this._cascades=[],this._groundShadowTiles=[],this._receivers=new nc,this._depthMode=new I(e.context.gl.LEQUAL,I.ReadWrite,[0,1]),this._uniformValues=st(),this._forceDisable=!1,this._devtoolsFolder=null,this.useNormalOffset=!1,this._shadowParameters={cascadeCount:2,normalOffset:3,shadowMapResolution:2048}}destroy(){for(let e of this._cascades)e.texture.destroy(),e.framebuffer.destroy();this._cascades=[]}_hasCasterGeometry(e,t){let n=this.painter.style.getLayerSourceCache(e);if(!n)return!1;let r=n.getSource();if(r.type===`model`)return r.getModels().length>0;let i=t[n.id];if(!i)return!1;for(let t of i){let r=n.getTile(t);if(r&&r.getBucket(e))return!0}return!1}updateShadowParameters(e,t,n){let r=this.painter;if(this._enabled=!1,this._drawShadowAfterLayer=-1,this._receivers.clear(),!t||!t.properties)return;let i=t.properties.get(`shadow-intensity`),a=t.properties.get(`shadow-draw-before-layer`);if(!t.shadowsEnabled()||i<=0)return;let s=-1,c=0;for(let t of r.style.order){let i=r.style._mergedLayers[t];i.hasShadowPass()&&!i.isHidden(e.zoom)&&this._hasCasterGeometry(i,n)&&(s=c),!a||a!==t&&a!==i.slot||(this._drawShadowAfterLayer=c>0?c-1:0),c+=1}if(this._enabled=s>=0,!this.enabled)return;this._drawShadowAfterLayer<0&&(this._drawShadowAfterLayer=s);let l=r.context,u=this._shadowParameters.shadowMapResolution,d=this._shadowParameters.shadowMapResolution;if(this._cascades.length===0||this._shadowParameters.shadowMapResolution!==this._cascades[0].texture.size[0]){this._cascades=[];for(let e=0;e<this._shadowParameters.cascadeCount;++e){let e=l.gl,t=l.createFramebuffer(u,d,0,`texture`),n=new tn(l,{width:u,height:d,data:null},e.DEPTH_COMPONENT16);t.depthAttachment.set(n.texture),this._cascades.push({framebuffer:t,texture:n,matrix:[],far:0,boundingSphereRadius:0,frustum:new R,scale:0})}}this.shadowDirection=b(t);let f=0;if(e.elevation){let t=e.elevation,n=[1e4,-1e4];t.visibleDemTiles.filter(e=>e.dem).forEach(e=>{let t=e.dem.tree;n[0]=Math.min(n[0],t.minimums[0]),n[1]=Math.max(n[1],t.maximums[0])}),n[0]!==1e4&&(f=(n[1]-n[0])*t.exaggeration())}let p=1.5*e.cameraToCenterDistance,m=3*p,h=new Float64Array(16);for(let t=0;t<this._cascades.length;++t){let n=this._cascades[t],r=e.height/50,i=1;this._shadowParameters.cascadeCount===1?i=m:t===0?i=p:(r=p,i=m);let[a,o]=ic(e,this.shadowDirection,r,i,this._shadowParameters.shadowMapResolution,f);n.scale=e.scale,n.matrix=a,n.boundingSphereRadius=o,S(h,n.matrix),n.frustum=R.fromInvProjectionMatrix(h,1,0,!0),n.far=i}let g=this._cascades.length-1;this._uniformValues.u_fade_range=[.75*this._cascades[g].far,this._cascades[g].far],this._uniformValues.u_shadow_intensity=i,this._uniformValues.u_shadow_direction=[this.shadowDirection[0],this.shadowDirection[1],this.shadowDirection[2]],this._uniformValues.u_shadow_texel_size=1/this._shadowParameters.shadowMapResolution,this._uniformValues.u_shadow_map_resolution=this._shadowParameters.shadowMapResolution,this._uniformValues.u_shadowmap_0=o.ShadowMap0,this._uniformValues.u_shadowmap_1=o.ShadowMap0+1,this._groundShadowTiles=r.transform.coveringTiles({tileSize:512,renderWorldCopies:!0});let _=r.transform.elevation;for(let e of this._groundShadowTiles){let t={min:0,max:0};if(_){let n=_.getMinMaxForTile(e);n&&(t=n)}this.addShadowReceiver(e.toUnwrapped(),t.min,t.max)}}get enabled(){return this._enabled&&!this._forceDisable}set enabled(e){this._enabled=e}drawShadowPass(e,t){if(!this.enabled)return;let n=this.painter,r=n.context;this._numCascadesToRender=this._receivers.computeRequiredCascades(n.transform.getFrustum(0),n.transform.worldSize,this._cascades),r.viewport.set([0,0,this._shadowParameters.shadowMapResolution,this._shadowParameters.shadowMapResolution]);for(let i=0;i<this._numCascadesToRender;++i){n.currentShadowCascade=i,r.bindFramebuffer.set(this._cascades[i].framebuffer.framebuffer),r.clear({color:G.white,depth:1});for(let r of e.order){let i=e._mergedLayers[r];if(!i.hasShadowPass()||i.isHidden(n.transform.zoom))continue;let a=e.getLayerSourceCache(i),o=a?t[a.id]:void 0;(i.type===`model`||o&&o.length)&&n.renderLayer(n,a,i,o)}}n.currentShadowCascade=0}drawGroundShadows(){if(!this.enabled)return;let e=this.painter,t=e.style,n=e.context,i=n.gl,a=t.directionalLight,o=t.ambientLight;if(!a||!o)return;let s=[],c=ln(e,e.longestCutoffRange);c.shouldRenderCutoff&&s.push(`RENDER_CUTOFF`),s.push(`RENDER_SHADOWS`),this.useNormalOffset&&s.push(`NORMAL_OFFSET`);let l=r(t,a,o),u=new I(i.LEQUAL,I.ReadOnly,e.depthRangeFor3D),d=new J({func:i.EQUAL,mask:255},0,255,i.KEEP,i.KEEP,i.KEEP);for(let t of this._groundShadowTiles){let r=t.toUnwrapped(),a=e.isTileAffectedByFog(t),o=e.getOrCreateProgram(`groundShadow`,{defines:s,overrideFog:a});this.setupShadows(r,o),e.uploadCommonUniforms(n,o,r,null,c);let f=ss(e.transform.calculateProjMatrix(r),l);o.draw(e,i.TRIANGLES,u,d,q.multiply,K.disabled,f,`ground_shadow`,e.tileExtentBuffer,e.quadTriangleIndexBuffer,e.tileExtentSegments,null,e.transform.zoom,null,null)}}getShadowPassDepthMode(){return this._depthMode}getGroundShadowLayerIndex(){return this._drawShadowAfterLayer}calculateShadowPassMatrixFromTile(e){let t=this.painter.transform,n=this._cascades[this.painter.currentShadowCascade].matrix;return w(new Float32Array(16),n,t.calculatePosMatrix(e))}calculateShadowPassMatrixFromMatrix(e){return w(ec,this._cascades[this.painter.currentShadowCascade].matrix,e)}setupShadows(e,t,n){if(!this.enabled)return;let r=this.painter.transform,i=this.painter.context,a=i.gl,s=this._uniformValues,c=r.calculatePosMatrix(e);for(let e=0;e<this._cascades.length;e++){let t=us(e);w(t,this._cascades[e].matrix,c),s[e===0?`u_light_matrix_0`:`u_light_matrix_1`]=t,i.activeTexture.set(a.TEXTURE0+o.ShadowMap0+e),this._cascades[e].texture.bindExtraParam(a.LINEAR,a.LINEAR,a.CLAMP_TO_EDGE,a.CLAMP_TO_EDGE,a.GREATER)}if(this.useNormalOffset=!!n,this.useNormalOffset){let t=sn(e.canonical),i=2/r.tileSize*P/this._shadowParameters.shadowMapResolution,a=i*this._cascades[0].boundingSphereRadius,o=i*this._cascades.at(-1).boundingSphereRadius,c=(n===`vector-tile`?1:3)*function(e){let t=v((e-22)/-22,0,1);return .125*(1-t)+4*t}(r.zoom);s.u_shadow_normal_offset=[t,a*c,o*c],s.u_shadow_bias=[1e-4,.0012,.012]}else s.u_shadow_bias=[36e-5,.0012,.012];t.setShadowUniformValues(i,s)}computeCascadeTileMatrices(e){let t=this._shadowParameters.cascadeCount;for(let n=0;n<t;n++){let t=ds[n]=ds[n]||new Float64Array(16);w(t,this._cascades[n].matrix,e)}return ds.length=t,ds}setupShadowsFromMatrix(e,t,n=!1){if(!this.enabled)return;let r=this._shadowParameters.cascadeCount;for(let t=0;t<r;t++)w(us(t),this._cascades[t].matrix,e);ls.length=r,this.setupShadowsFromCascadeMatrices(ls,t,n)}setupShadowsFromCascadeMatrices(e,t,n=!1){if(!this.enabled)return;let r=this.painter.context,i=r.gl,a=this._uniformValues;for(let t=0;t<this._shadowParameters.cascadeCount;t++)a[t===0?`u_light_matrix_0`:`u_light_matrix_1`]=e[t],r.activeTexture.set(i.TEXTURE0+o.ShadowMap0+t),this._cascades[t].texture.bindExtraParam(i.LINEAR,i.LINEAR,i.CLAMP_TO_EDGE,i.CLAMP_TO_EDGE,i.GREATER);if(this.useNormalOffset=n,n){let e=this._shadowParameters.normalOffset;a.u_shadow_normal_offset=[1,e,e],a.u_shadow_bias=[6e-5,.0012,.012]}else a.u_shadow_bias=[36e-5,.0012,.012];t.setShadowUniformValues(r,a)}getShadowUniformValues(){return this._uniformValues}getCurrentCascadeFrustum(){return this._cascades[this.painter.currentShadowCascade].frustum}computeSimplifiedTileShadowVolume(e,t,n,r){if(r[2]>=0)return{};let i=function(e,t,n){let r=n/(1<<e.canonical.z);return new c([e.canonical.x*r+e.wrap*n,e.canonical.y*r+e.wrap*n,0],[(e.canonical.x+1)*r+e.wrap*n,(e.canonical.y+1)*r+e.wrap*n,t])}(e,t,n).getCorners(),a=t/-r[2];r[0]<0?(V(i[0],i[0],[r[0]*a,0,0]),V(i[3],i[3],[r[0]*a,0,0])):r[0]>0&&(V(i[1],i[1],[r[0]*a,0,0]),V(i[2],i[2],[r[0]*a,0,0])),r[1]<0?(V(i[0],i[0],[0,r[1]*a,0]),V(i[1],i[1],[0,r[1]*a,0])):r[1]>0&&(V(i[2],i[2],[0,r[1]*a,0]),V(i[3],i[3],[0,r[1]*a,0]));let o={};return o.vertices=i,o.planes=[rc(i[1],i[0],i[4]),rc(i[2],i[1],i[5]),rc(i[3],i[2],i[6]),rc(i[0],i[3],i[7])],o}addShadowReceiver(e,t,n){this._receivers.add(e,c.fromTileIdAndHeight(e,t,n))}getMaxCascadeForTile(e){let t=this._receivers.get(e);return t&&t.lastCascade?t.lastCascade:0}},drawGroundEffect:ni,queryModelLayerRendered:function(e,t,n,r){let i=n.getSource();if(!i||i.type!==`model`)return{};let a=i,o={};o[e.id]=[];let s=o[e.id],c=0;for(let i of a.models){let a=n.getFeatureState(e.sourceLayer,i.id),o={type:`Unknown`,id:i.id,properties:i.featureProperties},l=e.paint.get(`model-rotation`).evaluate(o,a),u=e.paint.get(`model-scale`).evaluate(o,a),d=e.paint.get(`model-translation`).evaluate(o,a),f=e.paint.get(`model-elevation-reference`),p=[];or(p,i,r,i.position,l,u,d,f===`ground`,f===`ground`,!1),r.projection.name===`globe`&&(p=cr(p,r));let m=w([],r.projMatrix,p),h=t.isPointQuery()?t.screenBounds:t.screenGeometry,g=dr(h,r,m,i.aabb);if(g!=null){let t=new rn(void 0,0,0,0,i.id);t.layer=e.layer,t.properties=structuredClone(i.featureProperties),t.properties.layer=e.id,t.properties.uri=i.uri,t.properties.orientation=i.orientation,t.sourceLayer=e.sourceLayer,t.geometry={type:`Point`,coordinates:[i.position.lng,i.position.lat]},t.state=a,t.source=e.source,s.push({featureIndex:c,feature:t,intersectionZ:g})}++c}return o},queryModelLayerIntersectsFeature:function(e,t,n,r,i,a){if(!e.modelManager)return!1;let o=e.modelManager,s=t.tile.getBucket(e);if(!(s&&s instanceof ei))return!1;for(let r in s.instancesPerModel){let c=s.instancesPerModel[r],l=n.id===void 0?n.properties&&Object.hasOwn(n.properties,`id`)?n.properties.id:void 0:n.id;if(Object.hasOwn(c.idToFeaturesIndex,l)){let n=c.features[c.idToFeaturesIndex[l]],u=o.getModel(r,a||e.scope);if(!u)return!1;let d=[],f=new N(0,0),p=s.canonical,m=Number.MAX_VALUE;for(let e=0;e<n.instancedDataCount;++e){let r=16*(n.instancedDataOffset+e),a=c.instancedDataArray.float32,o=[a[r+4],a[r+5],a[r+6]];ci(p,f,Math.floor(a[r]),Math.floor(a[r+1])),or(d,u,i,f,n.rotation,n.scale,o,!1,!1,!1),i.projection.name===`globe`&&(d=cr(d,i));let s=w([],i.projMatrix,d),l=t.queryGeometry,h=l.isPointQuery()?l.screenBounds:l.screenGeometry,g=dr(h,i,s,u.aabb);g!=null&&(m=Math.min(g,m))}return m!==Number.MAX_VALUE&&m}}return!1},loadMatchingModelFeature:function(e,t,n,r){let i=e.getNodesInfo()[t];if(!i||i.hiddenByReplacement||!i.node.meshes)return;let o=Number.MAX_VALUE,s=i.node,c=n.tile,l=r.calculatePosMatrix(c.tileID.toUnwrapped()),u=i.evaluatedScale,d=0;r.elevation&&s.elevation&&(d=s.elevation*r.elevation.exaggeration());let f=s.anchor?s.anchor[0]:0,m=s.anchor?s.anchor[1]:0,h=p(new Float64Array(16),l,[f*(u[0]-1),m*(u[1]-1),d]);a(h,h,u);let g=n.queryGeometry,_=g.isPointQuery()?g.screenBounds:g.screenGeometry,v=function(e){let t=w([],h,e.globalMatrix);w(t,r.expandedFarZProjMatrix,t);for(let n=0;n<e.meshes.length;++n){let i=e.meshes[n];if(n===e.lightMeshIndex)continue;let a=dr(_,r,t,i.aabb);a!=null&&(o=Math.min(a,o))}if(e.children)for(let t of e.children)v(t)};if(v(s),o===Number.MAX_VALUE)return;let y=new N(0,0);return ci(c.tileID.canonical,y,i.node.anchor[0],i.node.anchor[1]),{intersectionZ:o,position:y,feature:i.feature}},ModelSource:class e extends h{constructor(e,t,n,r){super(),this.id=e,this.type=`model`,this.models=[],this._options=t,this._modelsInfo=new Map,this._abortController=null}cancelModelRequests(){this._abortController&&=(this._abortController.abort(),null)}async loadGLTFFromURI(e,t){return sr(e,e=>this.map._requestManager.transformRequest(e,l.Model,t),t)}async loadModel(t,n,r){try{let i=await this.loadGLTFFromURI(n.uri,r);if(r.aborted)return;let a=this._modelsInfo.get(t);if(!a)return;let o=ar(i),s=a.modelSpec,c=new ir(t,s.uri,s.position,s.orientation,o);e.applyModelSpecification(c,s),c.computeBoundsAndApplyParent(),this.models.push(c),a.model=c}catch(e){if(r.aborted)return;this.fire(new E(Error(`Could not load model ${t} from ${n.uri}`,{cause:e})))}}async load(){this._abortController||=new AbortController;let t=this._abortController.signal,n=[];for(let r in this._options.models){let i=this._options.models[r],a=this._modelsInfo.get(r);if(a&&a.model){a.modelSpec=i;let t=a.model;t.position=i.position==null?new N(0,0):new N(i.position[0],i.position[1]),t.orientation=i.orientation??[0,0,0],e.applyModelSpecification(t,i),t.computeBoundsAndApplyParent(),this.models.push(t)}else a?a.modelSpec=i:(this._modelsInfo.set(r,{modelSpec:i,model:null}),n.push(this.loadModel(r,i,t)))}n.length===0?this.loaded()&&this.fire(new z(`data`,{dataType:`source`,sourceDataType:`metadata`})):(await Promise.allSettled(n),t.aborted||this.fire(new z(`data`,{dataType:`source`,sourceDataType:`metadata`})))}static arrayFromColorSpecification(e){let t=e;if(t===void 0)return;if(Array.isArray(t))return[t[0],t[1],t[2]];let n=G.parse(t);return n?[n.r,n.g,n.b]:void 0}static applyModelSpecification(t,n){if(n.nodeOverrides&&e.convertNodeOverrides(t,n.nodeOverrides),n.materialOverrides&&e.convertMaterialOverrides(t,n.materialOverrides),n.nodeOverrideNames&&(t.nodeOverrideNames=[...n.nodeOverrideNames]),n.materialOverrideNames&&(t.materialOverrideNames=[...n.materialOverrideNames]),n.featureProperties&&(t.featureProperties=n.featureProperties),n.lightOverrides){let r=n.lightOverrides,i=e.arrayFromColorSpecification(r[`light-ambient-color`]),a=e.arrayFromColorSpecification(r[`light-directional-color`]);t.lightOverrides={ambientIntensity:r[`light-ambient-intensity`],ambientColor:i,directionalIntensity:r[`light-directional-intensity`],directionalColor:a}}else t.lightOverrides=void 0}static convertNodeOverrides(e,t){if(Array.isArray(t)&&t.every(e=>typeof e==`string`)){e.nodeOverrideNames=[];for(let n of t)e.nodeOverrideNames.push(n)}else Object.entries(t).forEach(([t,n])=>{let r={orientation:[0,0,0],minZoom:void 0,maxZoom:void 0};if(Object.hasOwn(n,`orientation`)){let e=n.orientation;e&&(r.orientation=e)}Object.hasOwn(n,`minzoom`)&&(r.minZoom=n.minzoom),Object.hasOwn(n,`maxzoom`)&&(r.maxZoom=n.maxzoom),e.nodeOverrides.set(t,r)})}static convertMaterialOverrides(t,n){if(Array.isArray(n)&&n.every(e=>typeof e==`string`)){t.materialOverrideNames=[];for(let e of n)t.materialOverrideNames.push(e)}else Object.entries(n).forEach(([n,r])=>{let i=e.arrayFromColorSpecification(r[`model-color`]),a={color:i===void 0?new G(1,1,1):new G(i[0],i[1],i[2]),colorMix:0,emissionStrength:0,opacity:1},o=r[`model-color-mix-intensity`];o!==void 0&&(a.colorMix=o);let s=r[`model-emissive-strength`];s!==void 0&&(a.emissionStrength=s);let c=r[`model-opacity`];c!==void 0&&(a.opacity=c),t.materialOverrides.set(n,a)})}onAdd(e){this.map=e,this.load()}hasTransition(){return!1}loaded(){if(this._modelsInfo.size===0)return!0;for(let e of this._modelsInfo.values())if(e.model==null)return!1;return!0}getModels(){return this.models}loadTile(e,t){}serialize(){return this._options}setProperty(e,t){return!1}reload(){this.cancelModelRequests();let e=et(this.id,this.scope);this.map.style.clearSource(e),this.models=[],this._modelsInfo.clear(),this.load()}onRemove(e){this.cancelModelRequests()}setModels(e){this.models=[];let t=new Map;for(let n in e){let r=e[n],i=this._modelsInfo.get(n);i&&i.modelSpec.uri===r.uri&&t.set(n,i)}if(this._modelsInfo.size!==t.size){this.cancelModelRequests();for(let[e,n]of t)n.model||t.delete(e)}this._modelsInfo=t,this._options.models=e,this.load()}},Tiled3dModelSource:class extends h{constructor(e,t,n,r){super(),this.type=`batched-model`,this.id=e,this.tileSize=512,this._options=t,this.tiles=this._options.tiles,this.maxzoom=t.maxzoom||19,this.minzoom=t.minzoom||0,this.roundZoom=!0,this.usedInConflation=!0,this.dispatcher=n,this.reparseOverscaled=!1,this.scheme=`xyz`,this._loaded=!1,this.setEventedParent(r)}onAdd(e){this.map=e,this.load()}reload(){this.cancelTileJSONRequest();let e=et(this.id,this.scope);this.load(()=>this.map.style.clearSource(e))}cancelTileJSONRequest(){this._tileJSONRequest&&=(this._tileJSONRequest.cancel(),null)}load(e){this._loaded=!1,this.fire(new z(`dataloading`,{dataType:`source`}));let t=Array.isArray(this.map._language)?this.map._language.join():this.map._language,n=this.map.getWorldview();this._tileJSONRequest=on(this._options,this.map._requestManager,t,n,(r,i)=>{this._tileJSONRequest=null,this._loaded=!0,r?(t&&console.warn(`Ensure that your requested language string is a valid BCP-47 code or list of codes. Found: ${t}`),n&&n.length!==2&&console.warn(`Requested worldview strings must be a valid ISO alpha-2 code. Found: ${n}`),this.fire(new E(r))):i&&(Object.assign(this,i),this.tileBounds=new se(i),f(i.tiles,this.map._requestManager._customAccessToken),this.fire(new z(`data`,{dataType:`source`,sourceDataType:`metadata`})),this.fire(new z(`data`,{dataType:`source`,sourceDataType:`content`}))),e&&e(r)})}hasTransition(){return!1}hasTile(e){return!this.tileBounds||this.tileBounds.contains(e.canonical)}loaded(){return this._loaded}async loadTile(t,n){let r=this.map._requestManager.normalizeTileURL(t.tileID.canonical.url(this.tiles,this.scheme)),i=!t.actor||t.state===`expired`;if(i)t.actor=this.dispatcher.getActor();else{if(t.state===`loading`)return void(t.reloadCallback=n);if(t.buckets){let e=Object.values(t.buckets);for(let t of e)t.dirty=!0;t.state=`loaded`;return}}let a=i?`loadTile`:`reloadTile`,o=new AbortController;t.request=o;let s=(r,i)=>(delete t.request,t.aborted?n(null):r&&!e(r)?n(r):(this.map._refreshExpiredTiles&&i&&t.setExpiryData(x(i.headers)),t.loadModelData(i,this.map.painter),t.state=`loaded`,n(null),void(t.reloadCallback&&=(this.loadTile(t,t.reloadCallback),null))));try{let e=await this.map._requestManager.transformRequest(r,l.Tile,o.signal);if(o.signal.aborted)return n(null);let i={request:e,data:void 0,uid:t.uid,tileID:t.tileID,tileZoom:t.tileZoom,zoom:t.tileID.overscaledZ,tileSize:this.tileSize*t.tileID.overscaleFactor(),type:this.type,source:this.id,scope:this.scope,showCollisionBoxes:this.map.showCollisionBoxes,renderSourceType:t.renderSourceType,brightness:this.map.style&&this.map.style.getBrightness()||0,pixelRatio:_.devicePixelRatio,promoteId:this.promoteId};t.request=t.actor.sendCancelable(a,i,{},s)}catch(e){if(o.signal.aborted)return n(null);n(e)}}abortTile(e){e.request&&(e.request.abort(),delete e.request),e.actor&&e.actor.notify(`abortTile`,{uid:e.uid,type:this.type,source:this.id,scope:this.scope})}serialize(){return{...this._options}}},loadModel:ur};export{ac as Standard};