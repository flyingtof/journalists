package org.terrevivante.journalists.infrastructure.repositories

import org.terrevivante.journalists.domain.Media
import org.terrevivante.journalists.domain.MediaId
import org.terrevivante.journalists.domain.Medias

class InMemoryMedias : Medias {

    private val content = mutableMapOf<MediaId, Media>()

    override fun save(media: Media) {
        content[media.id] = media
    }

    override fun findById(id: MediaId): Media? = content[id]

    override fun exists(mediaId: MediaId): Boolean = content.containsKey(mediaId)
}