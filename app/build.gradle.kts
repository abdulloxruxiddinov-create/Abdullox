plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}
android {
    namespace = "com.abdulloh.maktabvauuy"
    compileSdk = 34
    defaultConfig {
        applicationId = "com.abdulloh.maktabvauuy"
        minSdk = 24
        targetSdk = 34
        versionCode = 3
        versionName = "2.1"
    }
    // Har doim bir xil kalit: yangi APK eskisining ustiga o'rnatiladi
    val ks = rootProject.file("release.p12")
    if (ks.exists()) signingConfigs.getByName("debug") {
        storeFile = ks
        storeType = "pkcs12"
        storePassword = System.getenv("KEYSTORE_PASSWORD")
        keyAlias = "androiddebugkey"
        keyPassword = System.getenv("KEYSTORE_PASSWORD")
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions { jvmTarget = "17" }
}
dependencies {
    implementation("androidx.appcompat:appcompat:1.7.0")
    implementation("androidx.core:core-ktx:1.13.1")
}
