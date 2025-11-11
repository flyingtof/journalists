package org.terrevivante.journalists.infrastructure.repositories.media

import jakarta.persistence.Entity
import jakarta.persistence.Id
import jakarta.persistence.Table

@Entity
@Table(name = "media")
 class MediaDB(
    @Id
    var id: String,
    var name: String
){
     constructor():this("","")
 }