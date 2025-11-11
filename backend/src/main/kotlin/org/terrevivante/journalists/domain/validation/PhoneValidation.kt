package org.terrevivante.journalists.domain.validation

import com.google.i18n.phonenumbers.PhoneNumberUtil
import jakarta.validation.Constraint
import jakarta.validation.ConstraintValidator
import jakarta.validation.ConstraintValidatorContext
import jakarta.validation.Payload
import kotlin.reflect.KClass

@Target(AnnotationTarget.FIELD, AnnotationTarget.VALUE_PARAMETER)
@Retention(AnnotationRetention.RUNTIME)
@Constraint(validatedBy = [PhoneNumberValidator::class])
annotation class PhoneNumber(
    val message: String = "Numéro de téléphone invalide.",
    val groups: Array<KClass<*>> = [],
    val payload: Array<KClass<out Payload>> = []
)

private val phoneUtil = PhoneNumberUtil.getInstance()
class PhoneNumberValidator : ConstraintValidator<PhoneNumber, String?> {
    override fun isValid(value: String?, context: ConstraintValidatorContext): Boolean {
        if (value.isNullOrBlank()) return true // Laisser d'autres contraintes gérer le null/blank
        return try {
            val number = phoneUtil.parse(value, "FR")
            phoneUtil.isValidNumber(number)
        } catch (e: Exception) {
            false
        }
    }
}