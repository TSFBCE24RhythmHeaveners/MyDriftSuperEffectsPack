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
uniform float angle;
float pv_radius() { return radius; }
float pv_ratio() { return ratio; }
float pv_xpos() { return xpos; }
float pv_ypos() { return ypos; }
float pv_smoothmode() { return smoothmode; }
float pv_angle() { return angle; }

float n_nhkhn8w_value(vec2 uv) {
    return pv_ratio();
}

float n_n19e3k5_value(vec2 uv) {
    return 1.0 / (abs(n_nhkhn8w_value(uv)) < 1e-6 ? 1e-6 : n_nhkhn8w_value(uv));
}

float n_n36uye0_value(vec2 uv) {
    return pv_radius();
}

float n_nhsdu0x_value(vec2 uv) {
    return pv_angle();
}

float n_nn2qbwx_value(vec2 uv) {
    return n_nhsdu0x_value(uv) / (abs(-57.3) < 1e-6 ? 1e-6 : -57.3);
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

vec4 n_nrw89ey_image(vec2 uv) {
    float asp = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 ctr = vec2(0.5, 0.5);
    vec2 d = (uv - ctr) * vec2(asp, 1.0);
    float r = length(d);
    float fall = 1.0 - smoothstep(0.0, max(n_n36uye0_value(uv), 0.0001), r);
    float a = atan(d.y, d.x) + n_nn2qbwx_value(uv) * fall * fall;
    vec2 nd = r > 1e-6 ? vec2(cos(a), sin(a)) * r : d;
    vec2 p = ctr + vec2(nd.x / asp, nd.y);
    return n_ny18ofn_image(clamp(p, 0.0, 1.0));
}

vec2 n_n41kqso_p(vec2 uv) {
    return vec2(pv_xpos(), pv_ypos());
}

float n_ncb396k_value(vec2 uv) {
    return n_n36uye0_value(uv) / (abs(2.4) < 1e-6 ? 1e-6 : 2.4);
}

vec4 n_nsrutaj_image(vec2 uv) {
    float ang = radians(90.0);
    vec2 d = vec2(cos(ang), sin(ang));
    float t = clamp(dot(uv - 0.5, d) / max(abs(d.x) + abs(d.y), 0.0001) + 0.5, 0.0, 1.0);
    return mix(vec4(0.498039, 0.501961, 0.0, 1.0), vec4(1.0, 0.498039, 0.0, 1.0), t);
}

vec4 n_n46usvs_image(vec2 uv) {
    float ang = radians(90.0);
    vec2 d = vec2(cos(ang), sin(ang));
    float t = clamp(dot(uv - 0.5, d) / max(abs(d.x) + abs(d.y), 0.0001) + 0.5, 0.0, 1.0);
    return mix(vec4(0.501961, 0.498039, 0.0, 1.0), vec4(1.0, 0.501961, 0.0, 1.0), t);
}

vec4 n_n42s5pj_image(vec2 uv) {
    return mix(n_nsrutaj_image(uv), n_n46usvs_image(uv), clamp(0.5, 0.0, 1.0));
}

vec4 n_ny9cfen_image(vec2 uv) {
    mat2 M = mat2(1.0, 0.0, 0.0, n_ncb396k_value(uv));
    float det = determinant(M);
    mat2 inv = mat2(M[1][1], -M[0][1], -M[1][0], M[0][0]) / (abs(det) < 1e-6 ? 1e-6 : det);
    float asp = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 o = vec2(0.5, 1.0);
    vec2 p = (inv * ((uv - o - vec2(0.0, 0.0)) * vec2(asp, 1.0))) / vec2(asp, 1.0) + o;
    return n_n42s5pj_image(clamp(p, 0.0, 1.0));
}

float n_npyfi3o_value(vec2 uv) {
    return n_nhsdu0x_value(uv) / (abs(-340.0) < 1e-6 ? 1e-6 : -340.0);
}

vec4 n_nj96awo_image(vec2 uv) {
    float asp = u_resolution.x / max(u_resolution.y, 1.0);
    float a = (uv.x * max(floor(1.625), 1.0) - 0.5 - 0.0 / 360.0) * 6.2831853;
    float r = (1.0 - uv.y) * 4.0 * 0.5;
    vec2 p = n_n41kqso_p(uv) + vec2(cos(a), sin(a)) * r / vec2(asp, 1.0);
    return n_ny18ofn_image(clamp(p, 0.0, 1.0));
}

vec4 n_ntn9t2r_image(vec2 uv) {
    vec2 p = uv + (n_ny9cfen_image(uv).rg - 0.5) * 2.0 * n_npyfi3o_value(uv);
    return n_nj96awo_image(fract(p));
}

vec4 n_n420jcz_image(vec2 uv) {
    float asp = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 d = (uv - n_n41kqso_p(uv)) * vec2(asp, 1.0);
    float r = length(d) * 2.0 / max(4.0, 0.0001);
    float a = atan(d.y, d.x) / 6.2831853 + 0.5 + 0.0 / 360.0;
    return n_ntn9t2r_image(vec2(fract(a * max(floor(1.0), 1.0)), clamp(1.0 - r, 0.0, 1.0)));
}

vec4 n_nrnhskx_image(vec2 uv) {
    return pv_smoothmode() > 0.5 ? n_nrw89ey_image(uv) : n_n420jcz_image(uv);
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
