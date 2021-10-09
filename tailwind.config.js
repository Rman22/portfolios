module.exports = {
  purge: [
    './public/**/*.html',
    './public/**/*.js',
  ],
  darkMode: false, // or 'media' or 'class'
  theme: {
    extend: {
      colors:{
        'headerBg' : '#010101',
        'firstColor' : '#111111',
        'bgFooter' : '#1b1b1b'
      },
      fontFamily:{
          raleway: ['Raleway']
      },
      
    },
  },
  variants: {
    extend: {},
  },
  plugins: [],
}
