package org.terrevivante.journalists.infrastructure.repositories.contact

import jakarta.persistence.Embeddable
import jakarta.persistence.EmbeddedId
import jakarta.persistence.Entity
import jakarta.persistence.Table

@Entity
@Table(name = "contact")
class ContactDB(
    @EmbeddedId
    var id: ContactIdDB
) {
    constructor() : this(ContactIdDB())}

@Embeddable
class ContactIdDB(var personId: String = "", var mediaId: String = "") {
    constructor() : this("", "")
}