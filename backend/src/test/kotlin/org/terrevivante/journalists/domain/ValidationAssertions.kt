package org.terrevivante.journalists.domain

import org.assertj.core.api.Assertions.assertThatCode
import org.assertj.core.api.Assertions.assertThatThrownBy
import org.terrevivante.journalists.domain.validation.ConstraintViolationException
import org.terrevivante.journalists.domain.validation.Validator

fun <T : Any> T.shouldBeValid(): T {
    assertThatCode { Validator.validate(this) }.doesNotThrowAnyException()
    return this
}

fun shouldFailWithValidationError(shouldRaiseThrowable: () -> Unit) {
    assertThatThrownBy(shouldRaiseThrowable).isInstanceOf(ConstraintViolationException::class.java)
}
