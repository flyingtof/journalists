package org.terrevivante.journalists.infrastructure.repositories.media

import org.springframework.stereotype.Repository
import org.terrevivante.journalists.domain.Media
import org.terrevivante.journalists.domain.MediaId
import org.terrevivante.journalists.domain.Medias

@Repository
class MediasSQLImpl(
    private val repository: MediaDBRepository,
    private val mapper: MediaMapper
) : Medias {
    override fun save(media: Media) {
        val entity = mapper.toDB(media)
        repository.save(entity)
    }

    override fun findById(id: MediaId): Media? {
        return repository.findById(id.value)
            .map { mapper.toDomain(it) }
            .orElse(null)
    }

    override fun exists(mediaId: MediaId): Boolean = repository.existsById(mediaId.value)
}