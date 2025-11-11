plugins {
    id("com.github.node-gradle.node") version "3.5.1"
}

node {
    version.set("24.7.0")
    npmVersion.set("11.5.1")
    download.set(true)
}

tasks.register<com.github.gradle.node.npm.task.NpmTask>("buildAngular") {
    args.set(listOf("run", "build"))
}

tasks.register<com.github.gradle.node.npm.task.NpmTask>("testAngular") {
    args.set(listOf("run", "test"))
}
