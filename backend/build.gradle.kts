plugins {
    kotlin("jvm") version "1.9.25"
    kotlin("plugin.spring") version "1.9.25"
    id("org.springframework.boot") version "3.2.5"
    id("io.spring.dependency-management") version "1.1.7"
    jacoco
    kotlin("kapt") version "1.9.23"
}
ext {
    set("javaVersion", "21")
}
val javaVersion: String by ext

java.sourceCompatibility = JavaVersion.valueOf("VERSION_$javaVersion")

java {
    toolchain {
        languageVersion.set(JavaLanguageVersion.of(javaVersion))
    }
}

configurations {
    compileOnly {
        extendsFrom(configurations.annotationProcessor.get())
    }
}

repositories {
    mavenCentral()
}

dependencies {
    implementation("org.springframework.boot:spring-boot-starter-actuator")
    implementation("org.springframework.boot:spring-boot-starter-data-jpa")
    implementation("org.springframework.boot:spring-boot-starter-oauth2-resource-server")
    implementation("org.springframework.boot:spring-boot-starter-security")
    implementation("org.springframework.boot:spring-boot-starter-validation")
    implementation("org.springframework.boot:spring-boot-starter-web")
    implementation("com.fasterxml.jackson.module:jackson-module-kotlin")
    implementation("org.jetbrains.kotlin:kotlin-reflect")
    runtimeOnly("org.postgresql:postgresql")
    // ms access database driver
//    runtimeOnly("net.sf.ucanaccess:ucanaccess:5.0.1")
    implementation("org.liquibase:liquibase-core")
    implementation("org.hibernate.validator:hibernate-validator")
    implementation(libs.libphonenumber)
    implementation(libs.mapstruct)

    developmentOnly("org.springframework.boot:spring-boot-docker-compose")

    // annotation processor
    kapt(libs.mapstruct.processor)


    testImplementation("org.springframework.boot:spring-boot-starter-test")
    testImplementation("org.springframework.boot:spring-boot-testcontainers")
    testImplementation("org.jetbrains.kotlin:kotlin-test-junit5")
    testImplementation("org.springframework.security:spring-security-test")
    testImplementation("org.testcontainers:junit-jupiter")
    testImplementation("org.testcontainers:postgresql")
    testImplementation("org.assertj:assertj-core")
    testImplementation(libs.mockk)
    testRuntimeOnly("org.junit.platform:junit-platform-launcher")
}

kotlin {
    compilerOptions {
        freeCompilerArgs.addAll("-Xjsr305=strict")
    }
}
allOpen {
    annotation("jakarta.persistence.Entity")
    annotation("jakarta.persistence.MappedSuperclass")
    annotation("jakarta.persistence.Embeddable")
}

tasks.withType<Test> {
    useJUnitPlatform()
}

jacoco {
    toolVersion = "0.8.10"
}

tasks.jacocoTestReport {
    dependsOn(tasks.test)
    reports {
        xml.required.set(true)
        html.required.set(true)
    }
}

kapt {
    correctErrorTypes = true
}

// add frontend assets to the backend resources
val copyFrontendAssets = tasks.register<Copy>("copyFrontendAssets") {
    dependsOn(":frontend:buildAngular")
    from("../frontend/dist/frontend/browser")
    into("src/main/resources/static")
    doFirst {
        println("Copying frontend assets...")
    }
}

tasks.named("build") {
    dependsOn(":frontend:buildAngular")
}

copyFrontendAssets {
    dependsOn(":frontend:buildAngular")
}

tasks.named("processResources") {
    dependsOn(copyFrontendAssets)
}