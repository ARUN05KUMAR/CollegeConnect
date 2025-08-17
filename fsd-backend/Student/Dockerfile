# Use OpenJDK as base image
FROM eclipse-temurin:21-jdk-alpine

# Copy the built jar file into the container
ADD target/StudentApplication-0.0.1-SNAPSHOT.jar app.jar

# Expose the port (optional, for documentation)
EXPOSE 8081

# Run the jar file
ENTRYPOINT ["java", "-jar", "app.jar"]