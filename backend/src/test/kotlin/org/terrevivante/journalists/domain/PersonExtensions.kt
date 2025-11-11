package org.terrevivante.journalists.domain

fun Person.Companion.one(
    name: String = "John Doe",
    id: PersonId = PersonId.new(),
    email: PersonEmail? = null,
    phone: Phone? = null,
): Person {
    return Person(
        id = id,
        name = name,
        emails = email?.let { listOf(it) } ?: emptyList(),
        phones = phone?.let { listOf(it) } ?: emptyList(),
    )
}