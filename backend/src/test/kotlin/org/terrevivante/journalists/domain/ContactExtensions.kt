package org.terrevivante.journalists.domain

fun Contact.Companion.one(
    personId: PersonId = PersonId.new(),
    mediaId: MediaId = MediaId.new(),
) = Contact.of(personId = personId, mediaId = mediaId)