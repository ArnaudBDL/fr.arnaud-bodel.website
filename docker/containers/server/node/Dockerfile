# ========================================================================
# Dockerfile for Node.js
# ========================================================================

# -- Use the official Node.js image as a base
# -- https://hub.docker.com/_/node
FROM node:22-alpine


# ------------------------------------------------------------------------
# SYSTEM DEPENDENCIES
# ------------------------------------------------------------------------

# -- Install system dependencies
# -- Required for Node.js development and common tools
# -- Clean up apk cache to reduce image size
RUN apk add --no-cache \
    bash \
    curl \
    wget \
    git


# ------------------------------------------------------------------------
# WORKDIR & PROJECT
# ------------------------------------------------------------------------

# -- Set working directory
# -- Default: /var/www
WORKDIR /var/www

# -- Expose Node.js port
# -- Default is 3000
EXPOSE 3000

# -- Expose Angular port
# -- Default is 4200
EXPOSE 4200

# -- Expose Vite port
# -- Default is 5173
EXPOSE 5173


# ------------------------------------------------------------------------
# RUNTIME
# ------------------------------------------------------------------------

# -- Command to run Node.js
# -- This starts the Node.js application
# CMD ["tail", "-f", "/dev/null"]
CMD ["npm", "start"]


# ------------------------------------------------------------------------
# HEALTHCHECK
# ------------------------------------------------------------------------

HEALTHCHECK --interval=30s --timeout=5s --retries=3 \
    CMD node --version || exit 1