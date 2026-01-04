FROM mysql:8.0

# Set environment variables
ENV MYSQL_DATABASE=ecommerce
ENV MYSQL_ROOT_PASSWORD=password

# Copy initialization script
COPY init.sql /docker-entrypoint-initdb.d/

# Expose MySQL port
EXPOSE 3306
