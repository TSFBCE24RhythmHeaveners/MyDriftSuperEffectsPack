#version 330 core
in vec2 v_texCoord;
out vec4 fragColor;

uniform sampler2D u_currentTexture;
uniform vec2 u_resolution;
uniform float radius;
uniform float ratio;
uniform float xpos;
uniform float ypos;
uniform float smoothmode;
uniform float bulge;
float pv_radius() { return radius; }
float pv_ratio() { return ratio; }
float pv_xpos() { return xpos; }
float pv_ypos() { return ypos; }
float pv_smoothmode() { return smoothmode; }
float pv_bulge() { return bulge; }

vec4 over(vec4 top, vec4 bot) {
    float oa = top.a + bot.a * (1.0 - top.a);
    if (oa <= 0.0001) return vec4(0.0);
    vec3 rgb = (top.rgb * top.a + bot.rgb * bot.a * (1.0 - top.a)) / oa;
    return vec4(rgb, oa);
}

float luma(vec4 c) { return dot(c.rgb, vec3(0.2126, 0.7152, 0.0722)); }

float n_nhkhn8w_value(vec2 uv) {
    return pv_ratio();
}

float n_n19e3k5_value(vec2 uv) {
    return 1.0 / (abs(n_nhkhn8w_value(uv)) < 1e-6 ? 1e-6 : n_nhkhn8w_value(uv));
}

vec2 n_n41kqso_p(vec2 uv) {
    return vec2(pv_xpos(), pv_ypos());
}

float n_n36uye0_value(vec2 uv) {
    return pv_radius();
}

float n_nhsdu0x_value(vec2 uv) {
    return pv_bulge();
}

vec4 n_nv20vg8_image(vec2 uv) {
    return texture(u_currentTexture, uv);
}

vec4 n_ny18ofn_image(vec2 uv) {
    mat2 M = mat2(n_nhkhn8w_value(uv), 0.0, 0.0, 1.0);
    float det = determinant(M);
    mat2 inv = mat2(M[1][1], -M[0][1], -M[1][0], M[0][0]) / (abs(det) < 1e-6 ? 1e-6 : det);
    float asp = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 o = vec2(0.5, 0.5);
    vec2 p = (inv * ((uv - o - vec2(0.0, 0.0)) * vec2(asp, 1.0))) / vec2(asp, 1.0) + o;
    return n_nv20vg8_image(clamp(p, 0.0, 1.0));
}

vec4 n_n3wpvog_image(vec2 uv) {
    float asp = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 ctr = n_n41kqso_p(uv);
    vec2 d = (uv - ctr) * vec2(asp, 1.0);
    float ar = max(n_n36uye0_value(uv), 0.0001);
    float inside = 1.0 - smoothstep(ar * 0.8, ar, length(d));
    float k = min(ar, 1.0);
    vec2 dn = d / k;
    d = mix(d, dn * (1.0 - n_nhsdu0x_value(uv) * 0.5 + n_nhsdu0x_value(uv) * dot(dn, dn)) * k, inside);
    vec2 p = ctr + vec2(d.x / asp, d.y);
    return n_ny18ofn_image(clamp(p, 0.0, 1.0));
}

float n_n5vwlue_value(vec2 uv) {
    return n_n36uye0_value(uv) * 1.4;
}

vec4 n_nstz4z3_image(vec2 uv) {
    float asp = u_resolution.x / max(u_resolution.y, 1.0);
    float t = clamp(length((uv - n_n41kqso_p(uv)) * vec2(asp, 1.0)) / max(n_n5vwlue_value(uv), 0.0001), 0.0, 1.0);
    return mix(vec4(0.0, 0.0, 0.0, 1.0), vec4(1.0, 1.0, 1.0, 1.0), t);
}

vec4 n_nkcbw6z_image(vec2 uv) {
    vec4 col = n_nstz4z3_image(uv);
    vec3 rgb = clamp((col.rgb - 0.5) / max(0.5 - 0.5, 0.0001), 0.0, 1.0);
    rgb = pow(rgb, vec3(1.0 / max(4.0, 0.0001)));
    return vec4(mix(vec3(0.0), vec3(1.0), rgb), col.a);
}

vec4 n_n28uezu_image(vec2 uv) {
    vec4 col = n_ny18ofn_image(uv);
    return vec4(col.rgb, col.a * clamp(luma(n_nkcbw6z_image(uv)), 0.0, 1.0));
}

vec4 n_nyem1yg_image(vec2 uv) {
    float asp = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 ctr = n_n41kqso_p(uv);
    vec2 d = (uv - ctr) * vec2(asp, 1.0);
    float ar = max(n_n36uye0_value(uv), 0.0001);
    float inside = 1.0 - smoothstep(ar * 0.8, ar, length(d));
    float k = min(ar, 1.0);
    vec2 dn = d / k;
    d = mix(d, dn * (1.0 - n_nhsdu0x_value(uv) * 0.5 + n_nhsdu0x_value(uv) * dot(dn, dn)) * k, inside);
    vec2 p = ctr + vec2(d.x / asp, d.y);
    return n_ny18ofn_image(clamp(p, 0.0, 1.0));
}

vec4 n_nkru8j7_image(vec2 uv) {
    return over(n_n28uezu_image(uv), n_nyem1yg_image(uv));
}

vec4 n_nrnhskx_image(vec2 uv) {
    return pv_smoothmode() > 0.5 ? n_n3wpvog_image(uv) : n_nkru8j7_image(uv);
}

vec4 n_n366qgw_image(vec2 uv) {
    mat2 M = mat2(n_n19e3k5_value(uv), 0.0, 0.0, 1.0);
    float det = determinant(M);
    mat2 inv = mat2(M[1][1], -M[0][1], -M[1][0], M[0][0]) / (abs(det) < 1e-6 ? 1e-6 : det);
    float asp = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 o = vec2(0.5, 0.5);
    vec2 p = (inv * ((uv - o - vec2(0.0, 0.0)) * vec2(asp, 1.0))) / vec2(asp, 1.0) + o;
    return n_nrnhskx_image(clamp(p, 0.0, 1.0));
}

void main() {
    fragColor = n_n366qgw_image(v_texCoord);
}
