const path = require('path');

module.exports = {
  entry: './src/index.js',
  output: {
    filename: 'main.js',
    path: path.resolve(__dirname, 'dist'),
    clean: true,
  },
  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        // Force ESM parsing for your source files if auto-detection fails
        parser: {
          javascript: {
            commonjsMagicComments: true,
          },
        },
        type: 'javascript/esm',
        use:{
    loader: "babel-loader"
    },
      },
      {
        test: /\.s[ac]ss$/i,
        use: [
          'style-loader',
          'css-loader',
          'sass-loader',
        ],
      },
    ],
  },
  devServer: {
    static: {
      directory: path.join(__dirname, './'),
    },
  },
};