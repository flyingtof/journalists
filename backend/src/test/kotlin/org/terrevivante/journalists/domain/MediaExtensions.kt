package org.terrevivante.journalists.domain

fun Media.Companion.one(
    id: MediaId = MediaId.new(),
    name: String = "Sample Media",
) = Media(
    id = id,
    name = name,
)