package org.terrevivante.journalists.infrastructure.repositories.person

import jakarta.persistence.Column
import jakarta.persistence.Entity
import jakarta.persistence.Id
import jakarta.persistence.Table
import org.hibernate.annotations.JdbcTypeCode
import org.hibernate.type.SqlTypes

@Entity
@Table(name = "person")
class PersonDB(
    @Id
    var id: String,
    var name: String,
    @JdbcTypeCode(SqlTypes.JSON)
    @Column(columnDefinition = "JSON")
    var emails: List<String>,
    @JdbcTypeCode(SqlTypes.JSON)
    @Column(columnDefinition = "JSON")
    var phones: List<String>,
) {
    constructor() : this("", "", emptyList(), emptyList())
}