#version 330 core
in vec2 v_texCoord;
out vec4 fragColor;

uniform sampler2D u_currentTexture;
uniform sampler2D u_texture1;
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

mat2 rot2(float a) {
    float c = cos(a);
    float s = sin(a);
    return mat2(c, s, -s, c);
}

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

vec4 n_nuugwna_image(vec2 uv) {
    vec2 ctr = n_n41kqso_p(uv);
    vec4 sum = vec4(0.0);
    for (int k = 0; k < 24; ++k) {
        float s = 1.0 - 0.45 * float(k) / 23.0;
        sum += texture(u_currentTexture, ctr + (uv - ctr) * s);
    }
    return sum / 24.0;
}

vec4 n_nwkooc8_image(vec2 uv) {
    float asp = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 p = uv - vec2(0.0, 0.0) - vec2(0.5, 0.5);
    p.x *= asp;
    p = rot2(-radians(0.0)) * p;
    p /= max(0.5, 0.0001);
    p.x /= asp;
    p += vec2(0.5, 0.5);
    return n_nuugwna_image(clamp(p, 0.0, 1.0));
}

float n_nhsdu0x_value(vec2 uv) {
    return pv_bulge();
}

float n_nov8jtf_value(vec2 uv) {
    return pow(abs(luma(n_nwkooc8_image(uv))), n_nhsdu0x_value(uv));
}

float n_n6tgtzj_value(vec2 uv) {
    return pow(abs(n_nov8jtf_value(uv)), -0.75);
}

float n_nrbadk4_value(vec2 uv) {
    float t = clamp((n_n6tgtzj_value(uv) - -0.5) / (11.5 - -0.5 + 1e-6), 0.0, 1.0);
    return mix(0.0, 8.0, t);
}

vec4 n_nv20vg8_image(vec2 uv) {
    return texture(u_texture1, uv);
}

vec4 n_n6b91qh_image(vec2 uv) {
    float asp = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 p = uv - vec2(0.0, 0.0) - vec2(0.5, 0.5);
    p.x *= asp;
    p = rot2(-radians(0.0)) * p;
    p /= max(0.5, 0.0001);
    p.x /= asp;
    p += vec2(0.5, 0.5);
    return n_nv20vg8_image(clamp(p, 0.0, 1.0));
}

vec4 n_ny18ofn_image(vec2 uv) {
    mat2 M = mat2(n_nhkhn8w_value(uv), 0.0, 0.0, 1.0);
    float det = determinant(M);
    mat2 inv = mat2(M[1][1], -M[0][1], -M[1][0], M[0][0]) / (abs(det) < 1e-6 ? 1e-6 : det);
    float asp = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 o = vec2(0.5, 0.5);
    vec2 p = (inv * ((uv - o - vec2(0.0, 0.0)) * vec2(asp, 1.0))) / vec2(asp, 1.0) + o;
    return n_n6b91qh_image(clamp(p, 0.0, 1.0));
}

vec4 n_nu9r2ia_image(vec2 uv) {
    float asp = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 p = uv - vec2(0.0, 0.0) - n_n41kqso_p(uv);
    p.x *= asp;
    p = rot2(-radians(0.0)) * p;
    p /= max(n_nrbadk4_value(uv), 0.0001);
    p.x /= asp;
    p += n_n41kqso_p(uv);
    return n_ny18ofn_image(clamp(p, 0.0, 1.0));
}

float n_n36uye0_value(vec2 uv) {
    return pv_radius();
}

float n_n74wnpp_value(vec2 uv) {
    return n_n36uye0_value(uv) / (abs(2.0) < 1e-6 ? 1e-6 : 2.0);
}

float n_ntmzn9s_value(vec2 uv) {
    return sqrt(max(0.5, 0.0));
}

float n_ngcehe6_value(vec2 uv) {
    return n_n74wnpp_value(uv) * n_ntmzn9s_value(uv);
}

float n_n6we6lg_mask(vec2 uv) {
    float asp = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 d = rot2(-radians(0.0)) * ((uv - n_n41kqso_p(uv)) * vec2(asp, 1.0));
    float sd = length(d) - n_ngcehe6_value(uv);
    float soft = max(0.0, 0.0005);
    return 1.0 - smoothstep(-soft, soft, sd);
}

vec4 n_np2mm3t_image(vec2 uv) {
    vec4 col = vec4(vec3(n_n6we6lg_mask(uv)), 1.0);
    return vec4(mix(col.rgb, 1.0 - col.rgb, 1.0), col.a);
}

vec4 n_n8yz6wx_image(vec2 uv) {
    vec4 col = n_ny18ofn_image(uv);
    return vec4(col.rgb, col.a * clamp(luma(n_np2mm3t_image(uv)), 0.0, 1.0));
}

float n_nmhbwhx_value(vec2 uv) {
    return n_nhsdu0x_value(uv) / (abs(6.0) < 1e-6 ? 1e-6 : 6.0);
}

vec4 n_nv6otlw_image(vec2 uv) {
    float asp = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 ctr = n_n41kqso_p(uv);
    vec2 d = (uv - ctr) * vec2(asp, 1.0);
    float ar = max(n_n74wnpp_value(uv), 0.0001);
    float inside = 1.0 - smoothstep(ar * 0.8, ar, length(d));
    float k = min(ar, 1.0);
    vec2 dn = d / k;
    d = mix(d, dn * (1.0 - n_nmhbwhx_value(uv) * 0.5 + n_nmhbwhx_value(uv) * dot(dn, dn)) * k, inside);
    vec2 p = ctr + vec2(d.x / asp, d.y);
    return n_ny18ofn_image(clamp(p, 0.0, 1.0));
}

vec4 n_nr3n6b5_image(vec2 uv) {
    return over(n_n8yz6wx_image(uv), n_nv6otlw_image(uv));
}

vec4 n_nrnhskx_image(vec2 uv) {
    return pv_smoothmode() > 0.5 ? n_nu9r2ia_image(uv) : n_nr3n6b5_image(uv);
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

vec4 n_nmwksfl_image(vec2 uv) {
    float asp = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 p = uv - vec2(0.0, 0.0) - vec2(0.5, 0.5);
    p.x *= asp;
    p = rot2(-radians(0.0)) * p;
    p /= max(2.0, 0.0001);
    p.x /= asp;
    p += vec2(0.5, 0.5);
    return n_n366qgw_image(clamp(p, 0.0, 1.0));
}

void main() {
    fragColor = n_nmwksfl_image(v_texCoord);
}
