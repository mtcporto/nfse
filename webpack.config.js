const path = require('path');
const CopyPlugin = require('copy-webpack-plugin');

module.exports = {
  mode: 'development', // ou 'production'
  entry: './script.js', // Seu arquivo JavaScript principal
  output: {
    filename: 'bundle.js',
    path: path.resolve(__dirname, 'dist'),
    clean: true, // Limpa o diretório dist antes de cada build
  },
  devServer: {
    static: {
      directory: path.join(__dirname, 'dist'), // Servir arquivos da pasta dist
    },
    port: 8080, // Porta para o dev server
    historyApiFallback: true,
    allowedHosts: 'all',
  },
  plugins: [
    new CopyPlugin({
      patterns: [{ from: 'index.html', to: 'index.html' }, { from: 'style.css', to: 'style.css' }],
    }),
  ],
  // Adicione regras para carregar CSS se você estiver importando no JS
  module: {
    rules: [
      {
        test: /\.css$/i,
        use: ['style-loader', 'css-loader'],
      },
    ],
  },
};
