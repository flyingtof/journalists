package org.terrevivante.journalists.domain

import jakarta.validation.Valid
import jakarta.validation.constraints.NotBlank
import org.terrevivante.journalists.domain.validation.Validator
import java.util.*

class Media(
    @field:Valid
    val id: MediaId,
    @field:NotBlank
    val name: String,
) {
    init {
        Validator.validate(this)
    }

    // Equals and hashCode based on id only
    override fun equals(other: Any?): Boolean {
        if (this === other) return true
        if (other !is Media) return false
        return id == other.id
    }
    override fun hashCode(): Int = id.hashCode()

    companion object
}

data class MediaId(
    @field:NotBlank
    val value: String,
) {
    companion object {
        fun new(): MediaId = MediaId(UUID.randomUUID().toString())
    }
}

interface Medias {
    fun save(media: Media)
    fun findById(id: MediaId): Media?
    fun exists(mediaId: MediaId): Boolean
}
