#version 330 core
in vec2 v_texCoord;
out vec4 fragColor;

uniform sampler2D u_currentTexture;
uniform vec2 u_resolution;
uniform float radius;
uniform float xpos;
uniform float ypos;
float pv_radius() { return radius; }
float pv_xpos() { return xpos; }
float pv_ypos() { return ypos; }

vec2 n_n41kqso_p(vec2 uv) {
    return vec2(pv_xpos(), pv_ypos());
}

float n_n36uye0_value(vec2 uv) {
    return pv_radius();
}

float n_nwb3j7f_value(vec2 uv) {
    return sqrt(max(2.0, 0.0));
}

float n_n4ukuwf_value(vec2 uv) {
    return n_n36uye0_value(uv) / (abs(n_nwb3j7f_value(uv)) < 1e-6 ? 1e-6 : n_nwb3j7f_value(uv));
}

float n_n0bqkb6_value(vec2 uv) {
    return n_n4ukuwf_value(uv) * 0.64;
}

vec4 n_npukalt_color(vec2 uv) {
    return vec4(0.0, 0.9, 0.9, 1.0);
}

vec4 n_naq0xyr_color(vec2 uv) {
    return vec4(1.0, 1.0, 1.0, 1.0);
}

vec4 n_npk2ouk_image(vec2 uv) {
    float asp = u_resolution.x / max(u_resolution.y, 1.0);
    float t = clamp(length((uv - n_n41kqso_p(uv)) * vec2(asp, 1.0)) / max(n_n0bqkb6_value(uv), 0.0001), 0.0, 1.0);
    return mix(n_npukalt_color(uv), n_naq0xyr_color(uv), t);
}

void main() {
    fragColor = n_npk2ouk_image(v_texCoord);
}
