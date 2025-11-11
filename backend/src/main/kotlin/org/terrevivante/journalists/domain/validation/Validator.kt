package org.terrevivante.journalists.domain.validation

import jakarta.validation.Validation

class Validator(private val validator: jakarta.validation.Validator) {

    fun validate(obj: Any) {
        val violations = validator.validate(obj)
        if (violations.isNotEmpty()) {
            throw ConstraintViolationException(violations.map { ConstraintViolation.from(it) }.toSet())
        }
    }

    companion object {
        private val instance = Validator(Validation.buildDefaultValidatorFactory().validator)
        fun validate(obj: Any) = instance.validate(obj)
    }
}

data class ConstraintViolation(val property: String, val invalidValue: Any, val message: String) {
    companion object {
        fun from(exception: jakarta.validation.ConstraintViolation<*>): ConstraintViolation {
            return ConstraintViolation(exception.propertyPath.toString(), exception.invalidValue, exception.message)

        }
    }
}

data class ConstraintViolationException(val violations: Set<ConstraintViolation>) : RuntimeException()