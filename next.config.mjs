const nextConfig = {
  async redirects() {
    return [{ source: "/service", destination: "/services", permanent: true }];
  },
};

export default nextConfig;
