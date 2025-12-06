const theme = {
  color: {
    theme: '#C20C0C',
    secondary: '',
    white: '#fff',
    whiteBg: '#f2f2f2',
  },
  size: {
    fontSmall: '12px',
  },
  borderRadius: {
    small: '5px',
    middle: '10px',
    larger: '15px',
  },
  mixin: {
    wrapv1: `
      width: 1100px;
      margin: 0 auto;
    `,
    textNowrap: `
      white-space: nowrap;
      text-overflow: ellipsis;
      overflow: hidden;
    `,
  },
}

export default theme
