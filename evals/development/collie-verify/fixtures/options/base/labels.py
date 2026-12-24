def render(value, *, uppercase=None):
    enabled = True if uppercase is None else uppercase
    return value.upper() if enabled else value


def preview(value, **settings):
    return render(value, uppercase=settings.get("uppercase") or None)
