"""Set up MiniJ cloud monitoring and explicit appliance controls."""

from pathlib import Path

from homeassistant.components.frontend import add_extra_js_url, remove_extra_js_url
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.typing import ConfigType
from homeassistant.util.hass_dict import HassKey

from .api import MinijClient
from .const import CONF_TOKEN, DOMAIN, PLATFORMS
from .coordinator import MinijCoordinator
from .services import async_setup_services

type MinijConfigEntry = ConfigEntry[MinijCoordinator]

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)

_CARD_URL = "/minij/minij-card.js"
_CARD_ENTRIES: HassKey[set[str]] = HassKey("minij_card_entries")


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Serve the bundled dashboard card once per Home Assistant run."""
    await hass.http.async_register_static_paths(
        [
            StaticPathConfig(
                _CARD_URL, str(Path(__file__).with_name("www") / "minij-card.js"), False
            )
        ]
    )
    hass.data[_CARD_ENTRIES] = set()
    return True


async def async_setup_entry(hass: HomeAssistant, entry: MinijConfigEntry) -> bool:
    """Set up one MiniJ account."""
    client = MinijClient(async_get_clientsession(hass), entry.data[CONF_TOKEN])
    coordinator = MinijCoordinator(hass, entry, client)
    await coordinator.async_config_entry_first_refresh()
    entry.runtime_data = coordinator
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    async_setup_services(hass)
    card_entries = hass.data[_CARD_ENTRIES]
    if not card_entries:
        add_extra_js_url(hass, _CARD_URL)
    card_entries.add(entry.entry_id)

    @callback
    def async_unload_card() -> None:
        card_entries.remove(entry.entry_id)
        if not card_entries:
            remove_extra_js_url(hass, _CARD_URL)

    entry.async_on_unload(async_unload_card)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: MinijConfigEntry) -> bool:
    """Unload MiniJ entities and their shared polling listener."""
    return await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
