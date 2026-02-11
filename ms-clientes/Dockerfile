# Etapa 1: Compilación (Usando Java 25)
FROM maven:3.9-amazoncorretto-25-alpine AS build
WORKDIR /app
COPY pom.xml .
COPY src ./src
# Ejecutamos la compilación
RUN mvn clean package -DskipTests

# Etapa 2: Ejecución (Usando Java 25)
FROM amazoncorretto:25-alpine
WORKDIR /app

# Copiamos el JAR generado
COPY --from=build /app/target/*.jar app.jar

EXPOSE 8080

ENTRYPOINT ["java", "-jar", "app.jar"]