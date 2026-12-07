import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html, body, #root {
    width: 100%;
    height: 100%;
  }

  body {
    font-family: "Segoe UI", system-ui, -apple-system, Roboto, "Helvetica Neue", Arial, sans-serif;
    min-height: 100vh;
    color: #fff;
    -webkit-font-smoothing: antialiased;
    background-color: #0a5a2a;
    background-image:
      radial-gradient(ellipse at 50% 45%, #13843f 0%, #0b6a31 38%, #064220 75%, #032814 100%),
      repeating-linear-gradient(45deg, rgba(255,255,255,0.015) 0 2px, transparent 2px 6px);
    background-blend-mode: normal;
    background-attachment: fixed;
    overflow: hidden;
  }

  /* textura sutil de feltro por cima do gradiente */
  body::before {
    content: "";
    position: fixed;
    inset: 0;
    pointer-events: none;
    background-image:
      repeating-radial-gradient(circle at 20% 30%, rgba(255,255,255,0.025) 0 1px, transparent 2px 5px),
      repeating-radial-gradient(circle at 70% 60%, rgba(0,0,0,0.04) 0 1px, transparent 2px 5px);
  }

  #root {
    position: relative;
  }

  button, input {
    font-family: inherit;
  }
`;
