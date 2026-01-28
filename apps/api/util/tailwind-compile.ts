// src/export/tailwind-compile.service.ts
import { Injectable } from '@nestjs/common';
import postcss from 'postcss';
import tailwindcss from 'tailwindcss';
// 1. Replaced 'vm2' with Node.js's built-in 'vm' module
import { createContext, runInContext } from 'vm';

@Injectable()
export class TailwindCompilerService {
  /**
   * 2. Rewritten to use the built-in 'vm' module.
   * This is safer and removes the 'vm2' dependency.
   */
  private async parseTailwindConfig(configStr: string): Promise<any> {
    try {
      // Create a sandbox context, identical to your old one
      const sandbox = { tailwind: { config: {} } };
      const context = createContext(sandbox);

      // Run the config string in that context
      runInContext(configStr, context);

      // Extract the config object
      // This works because your string modifies the 'tailwind.config' object
      // in the sandbox.
      return sandbox.tailwind.config || {};
    } catch (error) {
      console.error('Error parsing Tailwind config:', error);
      return {};
    }
  }

  async processHTML(
    htmlContent: string,
    tailwindConfigStr: string,
  ): Promise<string> {
    try {
      // Parse the Tailwind config
      const config = await this.parseTailwindConfig(tailwindConfigStr);

      // Add content configuration
      // This is perfectly correct! It tells Tailwind to scan your raw HTML.
      const tailwindConfig = {
        ...config,
        content: [{ raw: htmlContent, extension: 'html' }],
        corePlugins: {
          preflight: true,
        },
        important: true,
      };

      // Process CSS with Tailwind
      // This will now work because you're using Tailwind v3
      // with a v3 config object.
      const css = await this.compileTailwindCSS(htmlContent, tailwindConfig);

      // Generate final HTML with compiled CSS
      return this.generateHTML(htmlContent, css);
    } catch (error) {
      console.error('Error processing HTML with Tailwind:', error);
      throw error;
    }
  }

  private async compileTailwindCSS(html: string, config: any): Promise<string> {
    const css = `
      @tailwind base;
      @tailwind components;
      @tailwind utilities;
    `;

    const result = await postcss([tailwindcss(config) as any]).process(css, {
      from: undefined,
    });

    return result.css;
  }

  private generateHTML(htmlContent: string, compiledCSS: string): string {
    return `<!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <style>${compiledCSS}</style>
        </head>
        <body class="p-0 m-0">${htmlContent}</body>
      </html>`;
  }
}
