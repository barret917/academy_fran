import { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    list-style-type:none;
    font-family:'Montserrat',sans-serif;
    a {
  color: #000; /* или любой другой цвет */
  text-decoration: none; /* чтобы убрать подчеркивание */
}
  
  }

  html {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    line-height: 1.5;
    
    
  }

  body {
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    /* padding-top:70px; */
    
  }

  :root {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    --small-card-width: 373px;
  --large-card-width: 782px;
  }
`;
