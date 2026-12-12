
# ===== Étape 1 : Build Maven =====
FROM maven:3.9-eclipse-temurin-21 AS build

WORKDIR /app

# Copier la configuration Maven
COPY pom.xml .

# Copier le code source Spring Boot
COPY src ./src

# Compiler et empaqueter.
# Le cache Maven et les tentatives multiples absorbent les téléchargements interrompus.
RUN --mount=type=cache,target=/root/.m2 \
    for attempt in 1 2 3 4 5; do \
        if mvn -B clean package -DskipTests; then exit 0; fi; \
        echo "Maven build failed (attempt $attempt), retrying..."; \
        sleep 10; \
    done; exit 1


# ===== Étape 2 : Exécution =====
FROM eclipse-temurin:21-jre

WORKDIR /app

# Copier le JAR généré
COPY --from=build /app/target/*.jar app.jar

# Port de Spring Boot
EXPOSE 8080

# Démarrer l'application
ENTRYPOINT ["java", "-jar", "app.jar"]
