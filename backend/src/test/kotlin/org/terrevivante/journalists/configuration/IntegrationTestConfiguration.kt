package org.terrevivante.journalists.configuration

import liquibase.integration.spring.SpringLiquibase
import org.junit.jupiter.api.BeforeEach
import org.slf4j.LoggerFactory
import org.springframework.beans.factory.annotation.Autowired
import org.springframework.boot.test.context.SpringBootTest
import org.springframework.boot.testcontainers.service.connection.ServiceConnection
import org.springframework.test.annotation.Rollback
import org.springframework.test.context.TestPropertySource
import org.springframework.transaction.annotation.Transactional
import org.testcontainers.containers.PostgreSQLContainer
import org.testcontainers.junit.jupiter.Container
import org.testcontainers.junit.jupiter.Testcontainers
import javax.sql.DataSource

@SpringBootTest
@Testcontainers
@Transactional
@Rollback
@TestPropertySource(properties = ["spring.liquibase.enabled=false"])
class IntegrationTestConfiguration {
    private val logger = LoggerFactory.getLogger(this::class.java)

    companion object {
        @JvmStatic
        @Container
        @ServiceConnection
        val postgres: PostgreSQLContainer<*> = PostgreSQLContainer("postgres:15.3")
            .withDatabaseName("testdb")
            .withUsername("test")
            .withPassword("test")
            .apply<PostgreSQLContainer<*>> {
                this.portBindings = listOf<String>("5433:5432")
            }

    }

    @BeforeEach
    fun setUp() {
        if (!postgres.isRunning) {
            logger.info("Starting PostgreSQL container")
            postgres.start()
        } else {
            logger.info("PostgreSQL container is already running")
        }
        runLiquibase()
    }

    @Autowired
    private lateinit var dataSource: DataSource
    private fun runLiquibase() {
        SpringLiquibase().apply {
            this.dataSource = this@IntegrationTestConfiguration.dataSource
            changeLog = "classpath:db/changelog/db.changelog-master.yaml"
            contexts = "test"
        }.also {
            logger.info("Starting Liquibase execution")
            it.afterPropertiesSet()
            logger.info("✅ Liquibase executed via TestConfiguration")
        }
    }
}
