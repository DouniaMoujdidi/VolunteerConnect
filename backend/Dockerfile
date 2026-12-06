
# ===== Étape 1 : Build Maven =====
FROM maven:3.9-eclipse-temurin-21 AS build

WORKDIR /app

# Copier la configuration Maven
COPY pom.xml .

# Télécharger les dépendances
RUN mvn dependency:go-offline -B

# Copier le code source Spring Boot
COPY src ./src


RUN mvn clean package -DskipTests -B


# ===== Étape 2 : Exécution =====
FROM eclipse-temurin:21-jre

WORKDIR /app

# Copier le JAR généré
COPY --from=build /app/target/*.jar app.jar

# Port de Spring Boot
EXPOSE 8080

# Démarrer l'application
ENTRYPOINT ["java", "-jar", "app.jar"]
