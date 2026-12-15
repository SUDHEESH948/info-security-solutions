export function glass(host: HTMLElement) {
  const canvas = document.createElement("canvas");
  canvas.width = 850;
  canvas.height = 380;
  const gl = canvas.getContext("webgl", { antialias: false });
  if (!gl) return;
  const program = gl.createProgram()!;
  function shader(type: number, src: string) {
    const s = gl!.createShader(type)!;
    gl!.shaderSource(s, src);
    gl!.compileShader(s);
    gl!.attachShader(program, s);
    gl!.deleteShader(s);
  }
  shader(
    gl.VERTEX_SHADER,
    "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}",
  );
  shader(
    gl.FRAGMENT_SHADER,
    `precision mediump float;
uniform float t;
void main(){
vec2 uv=gl_FragCoord.xy/vec2(850.,380.);
float u=uv.x+.105*sin(uv.y*4.+t)+.05*sin(uv.y*8.-t);
float rim=pow(max(0.,cos(u*10.-t)),24.);
vec3 col=mix(vec3(.018,.085,.15),vec3(.004,.50,.835),smoothstep(.25,1.3,u));
col+=rim*vec3(.38,.55,.62)*uv.x+vec3(.988,.50,.008)*pow(uv.x,5.)*.5;
gl_FragColor=vec4(col,1.);}`,
  );
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  host.append(canvas);
  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );
  const p = gl.getAttribLocation(program, "p"),
    t = gl.getUniformLocation(program, "t");
  gl.enableVertexAttribArray(p);
  gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
  const timer = setInterval(() => {
    gl.uniform1f(t, performance.now() * 0.00032);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }, 40);
  return () => {
    clearInterval(timer);
    gl.deleteBuffer(buffer);
    gl.deleteProgram(program);
    canvas.remove();
  };
}
