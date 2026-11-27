#version 330 core
in vec2 v_texCoord;
out vec4 fragColor;

uniform sampler2D u_currentTexture;
uniform vec2 u_resolution;
uniform float size;
uniform float xpos;
uniform float ypos;
uniform float angle;
uniform float xstretch;
uniform float ystretch;
uniform float xskew;
uniform float yskew;
uniform float xpivot;
uniform float ypivot;
uniform float wrap;
float pv_size() { return size; }
float pv_xpos() { return xpos; }
float pv_ypos() { return ypos; }
float pv_angle() { return angle; }
float pv_xstretch() { return xstretch; }
float pv_ystretch() { return ystretch; }
float pv_xskew() { return xskew; }
float pv_yskew() { return yskew; }
float pv_xpivot() { return xpivot; }
float pv_ypivot() { return ypivot; }
float pv_wrap() { return wrap; }

mat2 rot2(float a) {
    float c = cos(a);
    float s = sin(a);
    return mat2(c, s, -s, c);
}

float n_nr9hlof_value(vec2 uv) {
    return pv_xstretch();
}

float n_ngctbs8_value(vec2 uv) {
    return pv_yskew();
}

float n_nfsh8sd_value(vec2 uv) {
    return pv_xskew();
}

float n_nfo6b9u_value(vec2 uv) {
    return pv_ystretch();
}

vec2 n_nzxeqew_p(vec2 uv) {
    return vec2(pv_xpivot(), pv_ypivot());
}

vec2 n_nb2uir1_p(vec2 uv) {
    return vec2(pv_xpos(), pv_ypos());
}

float n_npm191j_value(vec2 uv) {
    return pv_angle();
}

float n_nh65lwp_value(vec2 uv) {
    return pv_size();
}

vec4 n_nbzuwr3_image(vec2 uv) {
    return texture(u_currentTexture, uv);
}

vec4 n_nr6wld8_image(vec2 uv) {
    float asp = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 p = uv - n_nb2uir1_p(uv) - n_nzxeqew_p(uv);
    p.x *= asp;
    p = rot2(-radians(n_npm191j_value(uv))) * p;
    p /= max(n_nh65lwp_value(uv), 0.0001);
    p.x /= asp;
    p += n_nzxeqew_p(uv);
    return n_nbzuwr3_image(fract(p));
}

vec4 n_nw28b7z_image(vec2 uv) {
    mat2 M = mat2(n_nr9hlof_value(uv), n_ngctbs8_value(uv), n_nfsh8sd_value(uv), n_nfo6b9u_value(uv));
    float det = determinant(M);
    mat2 inv = mat2(M[1][1], -M[0][1], -M[1][0], M[0][0]) / (abs(det) < 1e-6 ? 1e-6 : det);
    float asp = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 o = n_nzxeqew_p(uv);
    vec2 p = (inv * ((uv - o - vec2(0.0, 0.0)) * vec2(asp, 1.0))) / vec2(asp, 1.0) + o;
    return n_nr6wld8_image(clamp(p, 0.0, 1.0));
}

vec4 n_na6dp0a_image(vec2 uv) {
    float asp = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 p = uv - n_nb2uir1_p(uv) - n_nzxeqew_p(uv);
    p.x *= asp;
    p = rot2(-radians(n_npm191j_value(uv))) * p;
    p /= max(n_nh65lwp_value(uv), 0.0001);
    p.x /= asp;
    p += n_nzxeqew_p(uv);
    if (p.x < 0.0 || p.x > 1.0 || p.y < 0.0 || p.y > 1.0) return vec4(0.0);
    return n_nbzuwr3_image(p);
}

vec4 n_nr9k9bs_image(vec2 uv) {
    mat2 M = mat2(n_nr9hlof_value(uv), n_ngctbs8_value(uv), n_nfsh8sd_value(uv), n_nfo6b9u_value(uv));
    float det = determinant(M);
    mat2 inv = mat2(M[1][1], -M[0][1], -M[1][0], M[0][0]) / (abs(det) < 1e-6 ? 1e-6 : det);
    float asp = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 o = n_nzxeqew_p(uv);
    vec2 p = (inv * ((uv - o - vec2(0.0, 0.0)) * vec2(asp, 1.0))) / vec2(asp, 1.0) + o;
    if (p.x < 0.0 || p.x > 1.0 || p.y < 0.0 || p.y > 1.0) return vec4(0.0);
    return n_na6dp0a_image(clamp(p, 0.0, 1.0));
}

vec4 n_n97qcmv_image(vec2 uv) {
    return pv_wrap() > 0.5 ? n_nw28b7z_image(uv) : n_nr9k9bs_image(uv);
}

void main() {
    fragColor = n_n97qcmv_image(v_texCoord);
}
