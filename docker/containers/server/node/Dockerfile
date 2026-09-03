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

# -- Expose Node.js port
# -- Default is 3000
EXPOSE 3000

# -- Set working directory
# -- Default: /var/www
WORKDIR /var/www


# ------------------------------------------------------------------------
# RUNTIME
# ------------------------------------------------------------------------

# -- Command to run Node.js
# -- This starts the Node.js application
CMD ["tail", "-f", "/dev/null"]