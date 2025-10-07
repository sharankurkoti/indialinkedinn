module.exports = {
  async rewrites() {
    return [
      { source: '/api/proxy/:path*', destination: 'http://localhost:4000/api/:path*' }
    ];
  },
};
