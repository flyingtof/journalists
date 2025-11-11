package org.terrevivante.journalists.domain

import org.assertj.core.api.Assertions.assertThat
import org.junit.jupiter.params.ParameterizedTest
import org.junit.jupiter.params.provider.ValueSource
import kotlin.test.Test

class MediaTest {

    @Test
    fun `media with valid name should be valid`() {
        Media.one(name = "Sample Media").shouldBeValid()
    }

    @ParameterizedTest
    @ValueSource(strings = ["", "   "])
    fun `media with invalid name should not be valid`(invalidName: String) {
        shouldFailWithValidationError { Media.one(name = invalidName) }
    }

    @Test
    fun `media should have a non empty id`() {
        val media = Media.one()
        assertThat(media.id).isNotNull()
        assertThat(media.id.value).isNotBlank().isNotEmpty
        media.shouldBeValid()
    }

    @ParameterizedTest
    @ValueSource(strings = ["", "   "])
    fun `media with invalid id should not be valid`(invalidId: String) {
        shouldFailWithValidationError { Media.one(id = MediaId(invalidId)) }
    }
}