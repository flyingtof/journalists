package org.terrevivante.journalists.infrastructure.unitofwork

import org.springframework.stereotype.Component
import org.springframework.transaction.annotation.Transactional
import org.terrevivante.journalists.application.commandhandling.UnitOfWork

@Component
class TransactionalUnitOfWork : UnitOfWork {
    @Transactional
    override fun doWork(work: () -> Unit) {
        work()
    }
}