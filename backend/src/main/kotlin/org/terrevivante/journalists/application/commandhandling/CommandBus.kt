package org.terrevivante.journalists.application.commandhandling

class CommandBus(private val unitOfWork: UnitOfWork = NoOpUnitOfWork()) {
    private val handlers = mutableMapOf<Class<out Command>, CommandHandler<out Command>>()
    fun <C : Command> register(commandClass: Class<C>, handler: CommandHandler<C>) {
        handlers[commandClass] = handler
    }

    @Suppress("UNCHECKED_CAST")
    fun <C : Command> dispatch(command: C) {
        val handler = handlers[command::class.java] as? CommandHandler<C>
            ?: throw IllegalArgumentException("No handler registered for command ${command::class.java}")
        unitOfWork.doWork {
            handler.handle(command)
        }
    }
}

fun interface CommandHandler<C : Command> {
    fun handle(command: C)
}

interface Command

fun interface UnitOfWork {
    fun doWork(work: () -> Unit)
}

class NoOpUnitOfWork : UnitOfWork {
    override fun doWork(work: () -> Unit) {
        work()
    }
}