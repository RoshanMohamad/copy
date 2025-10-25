const nextConfig = {
  // Disable webpack persistent caching in development to avoid ENOENT rename errors
  webpack: (config, { dev }) => {
    if (dev && config.cache && config.cache.type === 'filesystem') {
      config.cache = false;
    }
    return config;
  },
};

export default nextConfig;
