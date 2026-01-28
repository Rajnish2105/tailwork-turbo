export class HTMLDto {
  constructor() {}

  validateTailwindConfig(config) {
    const allowedKeys = ['content', 'theme', 'plugins'];
    const theme = config.theme || {};
    const extend = theme.extend || {};

    // Basic shape check
    if (!Array.isArray(config.content)) return false;
    if (typeof extend.colors !== 'object') return false;
    if (typeof extend.fontFamily !== 'object') return false;
    if (!Array.isArray(config.plugins)) return false;

    // Optional: check for malicious content (like URLs or scripts)
    const asString = JSON.stringify(config);
    if (asString.match(/(http|fetch|axios|<script|<\/script>)/i)) return false;

    return true;
  }
}
